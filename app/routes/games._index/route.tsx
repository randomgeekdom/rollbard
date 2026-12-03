import { useSyncExternalStore } from "react";
import { Link, useSearchParams } from "react-router";

import { Container } from "../../components/Container/Container";
import { GameCard } from "../../games/GameCard";
import { statusLabel, typeLabel } from "../../games/labels";
import { getGames, type Game } from "../../lib/games.server";
import type { Route } from "./+types/route";
import styles from "./styles.module.css";

export function meta(_: Route.MetaArgs) {
  return [
    { title: "Games · Rollbard Studios" },
    {
      name: "description",
      content:
        "Every Rollbard Studios game, tabletop RPGs and video games, from planned to released.",
    },
  ];
}

// Runs at build time; the result is baked into the prerendered page.
export function loader() {
  return { games: getGames() };
}

type Filters = { type: Game["type"] | null; status: Game["status"] | null };
type Key = keyof Filters;

const types = Object.keys(typeLabel) as Game["type"][];
const statuses: Game["status"][] = ["in-development", "planned", "released"];

/** Short labels for the filter buttons (the tags use the long ones). */
const typeFilterLabel: Record<Game["type"], string> = { tabletop: "Tabletop", video: "Video" };

function readFilters(params: URLSearchParams): Filters {
  const type = params.get("type");
  const status = params.get("status");
  return {
    type: types.find((t) => t === type) ?? null,
    status: statuses.find((s) => s === status) ?? null,
  };
}

function matches(game: Game, filters: Filters) {
  return (
    (!filters.type || game.type === filters.type) &&
    (!filters.status || game.status === filters.status)
  );
}

/** The URL for a filter change, keeping the other filter. */
function filterHref(filters: Filters, key: Key, value: string | null) {
  const next = new URLSearchParams();
  const merged = { ...filters, [key]: value };
  if (merged.type) next.set("type", merged.type);
  if (merged.status) next.set("status", merged.status);
  const query = next.toString();
  return query ? `/games?${query}` : "/games";
}

const noSubscribe = () => () => {};

/**
 * False while the prerendered HTML hydrates, true after. The HTML is built with no
 * query string, so filters apply only once hydrated; that keeps hydration clean and
 * shows every game when JavaScript is off.
 */
function useHydrated() {
  return useSyncExternalStore(
    noSubscribe,
    () => true,
    () => false,
  );
}

function FilterGroup({
  label,
  filterKey,
  options,
  filters,
  games,
}: {
  label: string;
  filterKey: Key;
  options: { value: string; label: string }[];
  filters: Filters;
  games: Game[];
}) {
  const current = filters[filterKey];
  // Counts respect the other filter, so each number is what that button would show.
  const count = (value: string | null) =>
    games.filter((game) => matches(game, { ...filters, [filterKey]: value })).length;
  const items = [{ value: null, label: "All" }, ...options];
  return (
    <div className={styles.group} role="group" aria-labelledby={`filter-${filterKey}`}>
      <span id={`filter-${filterKey}`} className={styles.groupLabel}>
        {label}
      </span>
      <ul className={styles.options}>
        {items.map((item) => {
          const active = current === item.value;
          return (
            <li key={item.value ?? "all"}>
              <Link
                className={`notch ${styles.option}`}
                to={filterHref(filters, filterKey, item.value)}
                preventScrollReset
                replace
                aria-current={active ? "true" : undefined}
              >
                {item.label} <span className={styles.count}>{count(item.value)}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function Games({ loaderData }: Route.ComponentProps) {
  const { games } = loaderData;
  const [params] = useSearchParams();
  const hydrated = useHydrated();
  const filters: Filters = hydrated ? readFilters(params) : { type: null, status: null };
  const shown = games.filter((game) => matches(game, filters));
  const filtered = Boolean(filters.type || filters.status);

  return (
    <Container className={styles.page}>
      <header className={styles.header}>
        <h1>Games</h1>
        <p className={styles.lede}>
          Everything we&apos;ve made, are making and plan to make, tabletop and digital.
        </p>
      </header>

      <nav className={styles.filters} aria-label="Filter games">
        <FilterGroup
          label="Kind"
          filterKey="type"
          options={types.map((t) => ({ value: t, label: typeFilterLabel[t] }))}
          filters={filters}
          games={games}
        />
        <FilterGroup
          label="Status"
          filterKey="status"
          options={statuses.map((s) => ({ value: s, label: statusLabel[s] }))}
          filters={filters}
          games={games}
        />
      </nav>

      <p className={styles.summary} aria-live="polite">
        {filtered ? `Showing ${shown.length} of ${games.length} games` : `${games.length} games`}
      </p>

      {shown.length > 0 ? (
        <div className={styles.grid}>
          {shown.map((game) => (
            <GameCard key={game.slug} game={game} headingLevel={2} />
          ))}
        </div>
      ) : (
        <div className={styles.empty}>
          <p>
            {filters.status === "released"
              ? "Nothing released yet. Everything's still in the works."
              : "No games match those filters."}
          </p>
          <Link to="/games" preventScrollReset replace>
            Show all games
          </Link>
        </div>
      )}
    </Container>
  );
}

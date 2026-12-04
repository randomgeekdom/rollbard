import { data, Link } from "react-router";

import { Button } from "../../components/Button/Button";
import { Container } from "../../components/Container/Container";
import { Tag } from "../../components/Tag/Tag";
import { GameCover } from "../../games/covers";
import { statusLabel, statusTone, typeLabel } from "../../games/labels";
import { getGame } from "../../lib/games.server";
import type { Route } from "./+types/route";
import styles from "./styles.module.css";

export function meta({ loaderData }: Route.MetaArgs) {
  if (!loaderData) return [{ title: "Game not found · Rollbard Studios" }];
  const { game } = loaderData;
  return [
    { title: `${game.title} · Rollbard Studios` },
    { name: "description", content: game.pitch },
  ];
}

// Runs at build time for each game page listed in react-router.config.ts.
export function loader({ params }: Route.LoaderArgs) {
  const game = getGame(params.slug);
  if (!game) throw data(null, { status: 404 });
  return { game };
}

export default function GamePage({ loaderData }: Route.ComponentProps) {
  const { game } = loaderData;
  const kind = game.label ?? typeLabel[game.type];

  return (
    <Container className={styles.page}>
      <p className={styles.back}>
        <Link to="/games">← All games</Link>
      </p>

      <header className={styles.header}>
        <div className={styles.tags}>
          <Tag>{kind}</Tag>
          <Tag tone={statusTone[game.status]}>{statusLabel[game.status]}</Tag>
        </div>
        <h1 className={styles.title}>{game.title}</h1>
        <p className={styles.lede}>{game.pitch}</p>
      </header>

      <div className={styles.columns}>
        <aside className={`notch ${styles.facts}`} aria-labelledby="facts">
          <h2 id="facts" className="sr-only">
            At a glance
          </h2>
          <dl className={styles.list}>
            <div>
              <dt>Kind</dt>
              <dd>{kind}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>{statusLabel[game.status]}</dd>
            </div>
            {game.formats.length > 0 && (
              <div>
                <dt>Formats</dt>
                <dd>{game.formats.join(" · ")}</dd>
              </div>
            )}
          </dl>
          <p className={styles.note}>
            <b>Where it&apos;s at:</b> {game.statusNote}
          </p>

          <h3 className={styles.getIt}>Get it</h3>
          {game.links.length > 0 ? (
            <ul className={styles.links}>
              {game.links.map((link) => (
                <li key={link.url}>
                  <Button href={link.url} variant="primary">
                    {link.label}
                  </Button>
                </li>
              ))}
            </ul>
          ) : (
            <p className={styles.notYet}>Not out yet.</p>
          )}
          {/* The mailing list signup goes here (Mailing list signup item). */}
        </aside>

        <div className={styles.main}>
          <div className={styles.cover}>
            <GameCover slug={game.slug} title={game.title} />
          </div>

          <section aria-labelledby="about">
            <h2 id="about">About the game</h2>
            {/* Our own Markdown from content/games, rendered at build time. */}
            <div className={styles.prose} dangerouslySetInnerHTML={{ __html: game.html }} />
          </section>

          {game.media.length > 0 && (
            <section aria-labelledby="media">
              <h2 id="media">Media</h2>
              <ul className={styles.media}>
                {game.media.map((item) => (
                  <li key={item.src} className={styles.shot}>
                    <img src={item.src} alt={item.alt} loading="lazy" />
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </Container>
  );
}

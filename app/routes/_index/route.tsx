import { Button } from "../../components/Button/Button";
import { Card } from "../../components/Card/Card";
import { Container } from "../../components/Container/Container";
import { Tag } from "../../components/Tag/Tag";
import { GameCover } from "../../games/covers";
import { statusLabel, statusTone, typeLabel } from "../../games/labels";
import { getGames } from "../../lib/games.server";
import type { Route } from "./+types/route";
import styles from "./styles.module.css";

export function meta(_: Route.MetaArgs) {
  return [
    { title: "Rollbard Studios" },
    {
      name: "description",
      content:
        "Rollbard Studios makes tabletop RPGs and video games. Games built from the rules up.",
    },
  ];
}

// Runs at build time; the result is baked into the prerendered page.
export function loader() {
  return { games: getGames() };
}

/** The d20 from the logo, large, as hero artwork. */
function HeroDie() {
  return (
    <svg className={styles.die} viewBox="0 0 100 100" aria-hidden="true">
      <polygon points="50,2 91.6,26 91.6,74 50,98 8.4,74 8.4,26" fill="#2340c8" />
      <path
        d="M50,2V24M91.6,26L50,24L8.4,26M91.6,26L74,65L91.6,74M50,98L74,65M50,98L26,65L8.4,74M8.4,26L26,65"
        fill="none"
        stroke="#f7f4ee"
        strokeOpacity=".45"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <polygon points="50,24 74,65 26,65" fill="#3556e0" />
      <path d="M50,39Q52,49 62,51.5Q52,54 50,64Q48,54 38,51.5Q48,49 50,39Z" fill="#d9773a" />
    </svg>
  );
}

export default function Home({ loaderData }: Route.ComponentProps) {
  const { games } = loaderData;
  return (
    <>
      <Container as="section" className={styles.hero}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>Tabletop RPGs · Arcade games</p>
          <h1 className={styles.tagline}>Games built from the rules up.</h1>
          <p className={styles.lede}>
            Rollbard Studios makes tabletop RPGs and small arcade games, with a soft spot for retro
            science-fantasy. We start with how a game plays and build everything else around it.
          </p>
          <Button href="#games" size="lg">
            See what we&apos;re making
          </Button>
        </div>
        <HeroDie />
      </Container>

      <Container as="section" className={styles.games}>
        <h2 id="games">What we&apos;re making</h2>
        <div className={styles.grid}>
          {games.map((game) => (
            <Card
              key={game.slug}
              title={game.title}
              headingLevel={3}
              media={<GameCover slug={game.slug} />}
              tags={
                <>
                  <Tag>{typeLabel[game.type]}</Tag>
                  <Tag tone={statusTone[game.status]}>{statusLabel[game.status]}</Tag>
                </>
              }
            >
              <p className={styles.pitch}>{game.pitch}</p>
              <p>
                <b>Where it&apos;s at:</b> {game.statusNote}
              </p>
            </Card>
          ))}
        </div>
      </Container>

      <section className={styles.how} aria-labelledby="how">
        <Container className={styles.howInner}>
          <h2 id="how">How we work</h2>
          <div>
            <h3 className={styles.principle}>Mechanics first</h3>
            <p>
              Every game starts with how it plays. The rules are the heart of it, and everything
              else serves them.
            </p>
          </div>
          <div>
            <h3 className={styles.principle}>Designed, then refined</h3>
            <p>
              We test, tune and rewrite until each rule earns its place. Nothing stays in just for
              show.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}

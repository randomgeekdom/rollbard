import { Card } from "../components/Card/Card";
import { Tag } from "../components/Tag/Tag";
import type { Game } from "../lib/games.server";
import { GameCover } from "./covers";
import { statusLabel, statusTone, typeLabel } from "./labels";
import styles from "./GameCard.module.css";

type GameCardProps = {
  game: Game;
  headingLevel?: 2 | 3;
};

/**
 * A game as a card: cover, type and status tags, pitch and where it's at. Used on / and
 * /games. Links to the game's page when it has one.
 */
export function GameCard({ game, headingLevel = 3 }: GameCardProps) {
  return (
    <Card
      title={game.title}
      to={game.hasPage ? `/games/${game.slug}` : undefined}
      headingLevel={headingLevel}
      media={<GameCover slug={game.slug} title={game.title} />}
      tags={
        <>
          <Tag>{game.label ?? typeLabel[game.type]}</Tag>
          <Tag tone={statusTone[game.status]}>{statusLabel[game.status]}</Tag>
        </>
      }
    >
      <p className={styles.pitch}>{game.pitch}</p>
      <p>
        <b>Where it&apos;s at:</b> {game.statusNote}
      </p>
    </Card>
  );
}

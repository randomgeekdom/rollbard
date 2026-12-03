import { Button } from "../../components/Button/Button";
import { Card } from "../../components/Card/Card";
import { Container } from "../../components/Container/Container";
import { Logo } from "../../components/Logo/Logo";
import { Panel } from "../../components/Panel/Panel";
import { Tag } from "../../components/Tag/Tag";
import type { Route } from "./+types/route";
import styles from "./styles.module.css";

/**
 * Every shared component in every state, for checking the design system in both
 * themes. Unlinked and kept out of search engines.
 */
export function meta(_: Route.MetaArgs) {
  return [{ title: "Styleguide · Rollbard Studios" }, { name: "robots", content: "noindex" }];
}

const colours = [
  ["Background", "--color-bg"],
  ["Surface", "--color-surface"],
  ["Text", "--color-text"],
  ["Muted text", "--color-text-muted"],
  ["Accent", "--color-accent"],
  ["Go", "--color-go"],
  ["Spark", "--color-spark"],
  ["Border", "--color-border"],
  ["Parchment", "--color-panel"],
] as const;

function Art({ kind }: { kind: "table" | "screen" }) {
  return kind === "table" ? (
    <svg viewBox="0 0 320 160" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <rect width="320" height="160" fill="#2340c8" />
      <path d="M0 160 L120 40 L200 120 L260 70 L320 130 V160Z" fill="#1c34a8" />
      <circle cx="240" cy="48" r="16" fill="#d9773a" />
    </svg>
  ) : (
    <svg viewBox="0 0 320 160" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <rect width="320" height="160" fill="#15172b" />
      <circle cx="60" cy="40" r="1.5" fill="#f7f4ee" />
      <circle cx="250" cy="30" r="1.2" fill="#f7f4ee" />
      <circle cx="210" cy="130" r="1.5" fill="#f7f4ee" />
      <circle cx="160" cy="88" r="26" fill="#3be27a" />
    </svg>
  );
}

export default function Styleguide() {
  return (
    <Container className={styles.page}>
      <h1>Styleguide</h1>
      <p className={styles.lede}>
        Shared components from <code>app/components</code>. Use the theme button in the header to
        check both themes.
      </p>

      <section className={styles.section}>
        <h2>Logo</h2>
        <div className={styles.row}>
          <Logo className={styles.lockup} />
          <Logo variant="mark" className={styles.mark} />
        </div>
      </section>

      <section className={styles.section}>
        <h2>Colour</h2>
        <ul className={styles.swatches}>
          {colours.map(([name, token]) => (
            <li key={token}>
              <span className={styles.swatch} style={{ background: `var(${token})` }} />
              <b>{name}</b>
              <code>{token}</code>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.section}>
        <h2>Type</h2>
        <p className={styles.h1}>Heading 1 in Chakra Petch</p>
        <h2>Heading 2</h2>
        <h3>Heading 3</h3>
        <p>
          Body text in Atkinson Hyperlegible Next at 17px. Mechanics first, then the story they
          make. <a href="#type">A link</a> looks like this.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Buttons</h2>
        <div className={styles.row}>
          <Button variant="go" size="lg" to="/">
            Play SuperSphere
          </Button>
          <Button to="/">Browse games</Button>
          <Button variant="secondary" to="/">
            Read the devlog
          </Button>
          <Button variant="primary" disabled>
            Disabled
          </Button>
          <Button className="notch-focus">Focus ring</Button>
        </div>
      </section>

      <section className={styles.section}>
        <h2>Tags</h2>
        <div className={styles.row}>
          <Tag>Tabletop RPG</Tag>
          <Tag>Video game</Tag>
          <Tag tone="planned">Planned</Tag>
          <Tag tone="dev">In development</Tag>
          <Tag tone="released">Released</Tag>
        </div>
      </section>

      <section className={styles.section}>
        <h2>Cards</h2>
        <div className={styles.cards}>
          <Card
            title="Terra Machina"
            to="/"
            media={<Art kind="table" />}
            tags={
              <>
                <Tag>Tabletop RPG</Tag>
                <Tag tone="dev">In development</Tag>
              </>
            }
          >
            <p>A tabletop RPG inspired by 32-bit JRPGs.</p>
          </Card>
          <Card
            title="SuperSphere"
            to="/"
            media={<Art kind="screen" />}
            tags={
              <>
                <Tag>Video game</Tag>
                <Tag tone="dev">In development</Tag>
              </>
            }
          >
            <p>An arcade escape for browser and phone.</p>
          </Card>
          <Card title="Plain card, no link">
            <p>Cards work without media or tags too.</p>
          </Card>
        </div>
      </section>

      <section className={styles.section}>
        <h2>Panel</h2>
        <Panel as="section">
          <h3>Get the quickstart first</h3>
          <p>The one warm block on a page, for the mailing list and free downloads.</p>
          <Button to="/">Join the list</Button>
        </Panel>
      </section>
    </Container>
  );
}

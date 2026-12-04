import { Link } from "react-router";

import { Button } from "../../components/Button/Button";
import { Container } from "../../components/Container/Container";
import { Logo } from "../../components/Logo/Logo";
import { Principles } from "../../components/Principles/Principles";
import type { Route } from "./+types/route";
import styles from "./styles.module.css";

export function meta(_: Route.MetaArgs) {
  return [
    { title: "About · Rollbard Studios" },
    {
      name: "description",
      content:
        "Rollbard Studios is a one-person studio making tabletop RPGs and small arcade games.",
    },
  ];
}

/**
 * Anthony's avatar, if there is one: drop `avatar.png`, `.jpg`, `.webp` or `.svg` into
 * app/assets/about/. Until then the logo mark stands in.
 */
const avatars = import.meta.glob<string>("../../assets/about/avatar.{png,jpg,jpeg,webp,svg}", {
  eager: true,
  query: "?url",
  import: "default",
});
const avatarUrl = Object.values(avatars)[0];

export default function About() {
  return (
    <Container width="narrow" className={styles.page}>
      <header>
        <h1>About</h1>
        <p className={styles.lede}>
          Rollbard Studios is a one-person studio making tabletop RPGs and small arcade games. We
          write as &ldquo;we&rdquo;, but it&apos;s one designer at one desk, with a lot of dice.
        </p>
      </header>

      <section aria-labelledby="what">
        <h2 id="what">What we make</h2>
        <p>
          Retro-inspired science-fantasy: worlds where magic and machines meet, with a feel borrowed
          from 32-bit-era JRPGs and Atari-era arcade games. On the table, that means rulebooks,
          character sheets and GM tools. On screen, it means small, tight games you can play in a
          browser or on your phone.
        </p>
        <p>
          <Link to="/games">See the games</Link>
        </p>
      </section>

      <section aria-labelledby="name" className={styles.withArt}>
        <div>
          <h2 id="name">The name</h2>
          <p>
            Roll, for the dice. Bard, for the storyteller. Chance and story are what both kinds of
            game run on: dice get rolled at the table and tales get told afterwards, and a good
            arcade run leaves you with a story too.
          </p>
          <p>The logo says the same thing: a d20 inside an open scroll.</p>
        </div>
        <Logo variant="mark" className={styles.mark} />
      </section>

      <section aria-labelledby="how">
        <h2 id="how">How we work</h2>
        <div className={styles.principles}>
          <Principles />
        </div>
      </section>

      <section aria-labelledby="who" className={styles.withArt}>
        <div>
          <h2 id="who">Who&apos;s behind it</h2>
          <p>
            Rollbard Studios is Anthony C. Jones, a game designer whose favorite part of any game is
            how it works: the rules, the systems and the numbers under the hood. Terra Machina has
            been his main project for years, and its first rulebook is now being rebuilt from the
            rules up.
          </p>
        </div>
        {avatarUrl ? (
          <img className={styles.avatar} src={avatarUrl} alt="Anthony C. Jones's avatar" />
        ) : (
          <Logo variant="mark" className={styles.mark} />
        )}
      </section>

      <p className={styles.cta}>
        <Button to="/games" size="lg">
          Browse the games
        </Button>
      </p>
    </Container>
  );
}

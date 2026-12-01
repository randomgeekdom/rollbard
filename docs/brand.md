# Rollbard Studios — Identity Brief

This is the reference for who Rollbard Studios is. Site structure, visuals and copy should all match it.

## 1. Name & origin

**Rollbard** = _roll_ (the dice) + _bard_ (the storyteller): chance and story.

The name covers both sides of the studio. On the tabletop, dice are rolled and stories are told. In video games, systems create surprises and players come away with stories. Copy and visuals can use this theme lightly (dice, songs, tales retold), but it shouldn't turn into a gimmick.

## 2. Mission line

> **Games built from the rules up.**

It says the studio's real difference (mechanics first, section 7) in plain words, and it fits a rulebook and an arcade game equally. It doesn't lean on the dice-and-story theme, which keeps that theme light. Use it as the site tagline and in social bios.

Alternates kept on file:

- "We build games from the rules up." (the same line in the first person)
- "Retro science-fantasy for the table and the screen." (more descriptive)

## 3. Who we are

Rollbard Studios is a one-person studio run by a game designer whose strength is mechanics: systems, rules and the way a game plays. The copy says **"we"** so it reads as a studio, not a personal blog.

## 4. What we make

**Retro-inspired science-fantasy.** Rollbard games take their cue from classic video games (32-bit-era JRPGs, Atari-era arcade games) and lean toward worlds where magic and machines meet.

- **Tabletop RPGs**: rulebooks, character sheets and GM resources.
- **Video games**: small, tight arcade-style games for the browser and phones.

### Current projects

| Project           | Type                                 | Pitch                                                                                                                                                                                   | Status                                                                   |
| ----------------- | ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| **Terra Machina** | Tabletop RPG                         | A fantasy world that has advanced into an age of technology, where the gods of the machine coexist with the gods of the natural world. Inspired by 32-bit-era JRPGs.                    | In development (v1 rulebook exists; the new version is being redesigned) |
| **SuperSphere**   | Arcade video game (browser + mobile) | A sci-fi prisoner makes a break for it: steer a ball that never stops along zigzag paths to reach the green star. Every five levels, it gets faster. Stark Atari-style black and white. | In development (design and planning)                                     |

## 5. Audience

| Priority  | Who                                                                                                               | What they want from the site                               |
| --------- | ----------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| Primary   | TTRPG players and GMs who buy indie games (itch.io, DriveThruRPG, crowdfunding backers), especially fans of JRPGs | What's out, what's coming, free stuff to try, where to buy |
| Secondary | Indie and retro arcade video game players, often the same people                                                  | Play links, platforms, store links                         |
| Tertiary  | Press, publishers, collaborators                                                                                  | Press kit, contact, studio background                      |

## 6. Voice & tone

**Warm and wry**, like a good GM at the table: friendly, a little playful, never corporate.

- **Plain over purple.** Flavour text belongs in the games. Site copy is clear and direct.
- **Confident, not hype.** Show the work, skip the superlatives.
- **Inviting.** Assume the reader might be new to tabletop RPGs, and never gatekeep.
- **Person:** always "we".

### Do / Don't

| ✅ Do                                                    | ❌ Don't                                        |
| -------------------------------------------------------- | ----------------------------------------------- |
| "Our first adventure is out."                            | "An EPIC journey AWAITS!"                       |
| "Roll 2d10, add your modifiers. That's the core of it."  | "Unlock exclusive content now!"                 |
| "It's a small game about a ball that won't stop."        | "The most innovative RPG experience ever made." |
| "We're still working on this one. Here's where it's at." | "Coming soon™" with no details                  |

## 7. What makes us distinct

- **Mechanics first.** Every Rollbard game starts with how it plays. The rules and systems are the heart of it, and everything else serves them.
- **Designed, then refined.** Rules are tested, tuned and rewritten until each one earns its place, with nothing left in just for show.

## 8. Visual identity

### Logo

The mark is a **d20 inside an open scroll**: the die is the roll, the scroll is the bard's part (and a scroll is a roll too). The wordmark is "ROLLBARD" in Chakra Petch 700 over "STUDIOS" in Atkinson Hyperlegible Next, spaced to the same width and outlined to paths.

All logo files are generated by `npm run brand` (`scripts/build-brand.js`). Change the geometry there, never in the generated files.

| File (`app/assets/brand/`)            | Use                                                         |
| ------------------------------------- | ----------------------------------------------------------- |
| `mark.svg`                            | Full-colour mark, 48px and up                               |
| `mark-small.svg`                      | Simplified mark (no outlines or facet lines), under 48px    |
| `mark-ink.svg` / `mark-paper.svg`     | One-colour mark for print, stamps, and photos               |
| `wordmark-ink.svg` / `-paper.svg`     | Wordmark alone                                              |
| `lockup-ink.svg` / `lockup-paper.svg` | Mark and wordmark side by side: ink on light, paper on dark |

Favicons and app icons in `public/` come from the same script: `favicon.svg` and `favicon.ico` (16/32/48) use the simplified mark; `apple-touch-icon.png` and `icon-192/512.png` put the full mark on a cobalt square.

Rules:

- Clear space around the logo: at least the height of one scroll roll on every side.
- Minimum size: full mark 48px, simplified mark 16px, lockup 120px wide.
- Don't recolour the full-colour mark, stretch it, add effects, or set the wordmark in live text.
- Game logos (Terra Machina, SuperSphere) are their own; the studio mark sits beside them, not inside them.

### Colour

| Name       | Hex       | Role                                                        |
| ---------- | --------- | ----------------------------------------------------------- |
| Cobalt     | `#2340C8` | Lead colour: brand, links, buttons (from JRPG menu windows) |
| Copper     | `#D9773A` | Support: the spark, scroll rolls, highlights                |
| Star green | `#3BE27A` | The one main action on a page: play, sign up, released      |
| Ink        | `#15172B` | Text by day, background by night                            |
| Paper      | `#F7F4EE` | Background by day, text by night                            |
| Parchment  | `#F3D9B8` | The scroll; warm panels                                     |

Copper and star green are too light for small text on paper, so the light theme uses `#A4521F` and `#12873F` for text. The theme tokens are in `app/styles/tokens.css`.

### Type

- **Chakra Petch** 500/700: headings, wordmark, buttons, card titles.
- **Atkinson Hyperlegible Next** 400/700: body, rules text, navigation, forms. Body is 17px; nothing under 13px.

Both are OFL and self-hosted through Fontsource, so pages make no requests to Google.

### Recurring shape

Notched (cut) corners on buttons, cards, tags and panels, from menu windows: the **top-left and bottom-right** corners are cut, never all four. Sizes: 5px tags, 8px buttons, 14px cards, 18px panels. Built as the global `notch` class in `app/styles/notch.css`; don't hand-roll clip paths.

### Components and theme

Shared components live in `app/components/` and are all shown on `/styleguide` (unlinked, noindex):

- **Button**: primary (cobalt), go (star green, at most one per page, for the main action), secondary (cobalt outline). Sizes md and lg.
- **Card**: notched surface with optional media, tags and a whole-card link.
- **Tag**: game type (neutral), in development (copper), released (green).
- **Panel**: parchment with ink text in both themes; the one warm call-out on a page.
- **Logo**: the lockup is inlined so the wordmark follows the theme (`lockup.svg`, wordmark in `currentColor`). The ink/paper files are for press and print.
- **SiteLayout**: skip link, header, main, footer. A route opts out with `export const handle = { bare: true }`.

Light/dark: the OS decides until the visitor uses the theme button; their choice is saved in `localStorage` and set as `data-theme` on `<html>` before first paint. Theme colours are defined once each with `light-dark()` in `app/styles/tokens.css`. Header and footer links come from `app/site.ts` and only appear once their page is live.

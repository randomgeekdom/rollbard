# Rollbard Studios — TODO

rollbard.com is being rebuilt from scratch as the home of **Rollbard Studios**, a studio making tabletop RPGs and video games.

Work this list with `/next`. Each item is designed first, presented for approval, and only built after a "proceed".

Status markers: `[ ]` todo · `[~]` in progress (design presented, awaiting decision) · `[x]` done · `[-]` dropped

## Phase 1 — Foundation

- [x] **Studio identity brief** — Define who Rollbard Studios is: mission line, tone/voice, audience, what makes it distinct. Output: `docs/brand.md`.
- [x] **Fill brand brief TBDs** — Answer the open items in `docs/brand.md`: studio size and "I" vs "we", current/planned projects, genre leaning, distinctness statements, promises to players, name origin.
- [x] **Site goals & sitemap** — Decide what the site must do (showcase games, build a mailing list, sell, host rules/downloads, devlog) and the page structure that serves it.
- [x] **Tech stack decision** — React is decided. Choose the React setup (e.g. Vite + React SPA, Next.js, Astro with React islands), TypeScript or not, styling approach, and hosting/deploy target for rollbard.com.
- [x] **Clean slate** — Delete everything from the old Vue scaffold (src, public, configs, package.json, lockfile, node_modules) and set up the chosen React stack, linting/formatting, and a working dev/build.
- [x] **Deployment pipeline** — Get a placeholder page live with automatic deploys from `master`. Live at rollbard.randomgeekdom.workers.dev; the domain is attached in the next item.
- [x] **Move DNS to Cloudflare** — Add rollbard.com to Cloudflare, copy over any existing Hover DNS records (MX/TXT for email), then switch the nameservers at Hover to Cloudflare. Needed before the domain can point at the site. Then attach `rollbard.com` to the `rollbard` Worker, redirect `www` to it, and remove the old Azure A and `www` CNAME records (the Azure site is gone, so they dangle and could be taken over). Decide whether to turn off the workers.dev URL afterwards.

## Phase 2 — Look & feel

- [x] **Visual identity** — Logo direction, color palette, typography, favicon. Must work for both tabletop and digital games.
- [x] **Design system basics** — Layout, header/footer, buttons, cards, light/dark theme as reusable components. Include the notched-corner shape from the visual identity, and make the logo follow the theme switch (the home page swaps `lockup-ink`/`lockup-paper` with a `prefers-color-scheme` `<picture>`, which won't follow a manual toggle).
- [x] **New tagline** — Replace "We make games worth retelling." (the user doesn't like it). It's the mission line in `docs/brand.md`, the home page `h1` and the home page meta description.

## Phase 3 — Core pages

- [x] **Home page** — Studio intro, featured projects, call to action.
- [x] **Games index** — One place listing all projects, filterable by tabletop vs. video game and by status (in development / released).
- [ ] **Game detail page template** — Pitch, media, status, platforms/formats, where to get it. Then link the game cards on `/` and `/games` to their pages (pass `to` to `GameCard`). Decide whether planned games get a page yet or stay unlinked.
- [ ] **About page** — The studio, the people, the story.
- [ ] **Contact** — Contact method(s) and press/business inquiries.
- [ ] **Press kit** — `/press` page: boilerplate, logos, screenshots, fact sheet, contact.
- [ ] **SuperSphere play page** — `/games/supersphere/play`: full-screen page for the Phaser game, and how the game's build gets into the site's deploy.

## Phase 4 — Community & content

- [ ] **Mailing list signup** — Pick a provider and add signup to the site, including a parchment `Panel` on the home page with its one green button.
- [ ] **Devlog / news** — Simple content-driven blog for updates (markdown-based). Add the latest three posts to the home page.
- [ ] **Free downloads / resources** — Hosting for PDFs, character sheets, quickstart rules, demo builds, plus the `/free` page that gathers them.
- [ ] **Social links & sharing** — Social profiles, Open Graph/Twitter card images.

## Phase 5 — Polish & launch

- [ ] **SEO & metadata** — Titles, descriptions, sitemap.xml, robots.txt, structured data. Leave the noindex `/styleguide` out of sitemap.xml.
- [ ] **Accessibility & performance pass** — Lighthouse audit, keyboard navigation, contrast, image optimization.
- [ ] **Dependency audit** — `npm audit` reports a moderate minimatch advisory pulled in by `@react-router/fs-routes` (no fix as of 2026-11-23; build-time only). Re-check and upgrade; also move to ESLint 10 / TypeScript 7 once the lint plugins support them.
- [ ] **Analytics** — Privacy-respecting analytics choice and setup.
- [ ] **DNSSEC** — Turn on DNSSEC for rollbard.com in Cloudflare, then add the DS record at Hover (Domain → Advanced → DNSSEC).
- [ ] **HSTS** — Decide whether to turn on HSTS (hard to undo; do it once HTTPS-only is settled).
- [ ] **Launch** — Final checks and announce.

## Other projects

- [ ] **Start forktale gamestory engine**

## Decisions log

Record the outcome of each approved design here (date, item, decision) so later items build on it.

- 2026-11-19 — Starting over — None of the existing repo contents need to be kept. The site will be built with React.
- 2026-11-20 — Studio identity brief — Wrote `docs/brand.md`. Mission line: "We make games worth retelling." Name read as roll (dice) + bard (storyteller). Audience: TTRPG players/GMs first, indie video game players second, press third. Voice: warm and wry, plain over purple, confident not hype, defaults to "we". Studio-specific facts are left as TBDs (follow-up item added).
- 2026-11-20 — Fill brand brief TBDs — Solo studio that writes as "we". Name confirmed as roll + bard. Leaning: retro-inspired science-fantasy. Current projects: Terra Machina (tabletop RPG inspired by 32-bit JRPGs, in development) and SuperSphere (arcade browser/mobile game about a sci-fi prisoner escaping, in development). Distinct: "Mechanics first" and "Designed, then refined". Promises-to-players section dropped.
- 2026-11-20 — Site goals & sitemap — Wrote `docs/sitemap.md`. Goals in order: show the games, grow the mailing list, free downloads, devlog, link out to stores (no on-site checkout), press. Routes: `/`, `/games`, `/games/:slug`, `/games/supersphere/play`, `/devlog`, `/devlog/:slug`, `/free`, `/about`, `/press`, `/contact`, `/404`. Header: Games · Devlog · Free · About. SuperSphere will be built with Phaser + TypeScript and be playable on rollbard.com. Added Press kit and SuperSphere play page items.
- 2026-11-22 — Tech stack decision — Wrote `docs/stack.md`. Astro rejected. React Router v7 (framework mode, Vite) with prerendering to static HTML; TypeScript strict; Markdown content in `content/` parsed at build time (gray-matter + remark/rehype, Zod-validated front matter); plain CSS with design tokens + CSS Modules; npm (pnpm dropped); ESLint flat config + Prettier; hosted on Cloudflare with auto-deploy from `master`. rollbard.com stays registered at Hover with DNS moved to Cloudflare (follow-up item added).
- 2026-11-23 — Clean slate — Removed the Vue scaffold. Set up React Router **v8** (current major, replacing the v7 named in the stack decision; same framework mode) on Vite 8 with `ssr: false` + `prerender: true`, `flatRoutes()` file routing (routes with their own CSS use folders: `app/routes/<name>/route.tsx`), strict TypeScript 6.0, ESLint 9 flat config (React, hooks, jsx-a11y, Prettier), Prettier (printWidth 100), `.gitattributes` forcing LF. Placeholder tokens in `app/styles/tokens.css`. Placeholder home page ("We make games worth retelling. New site coming soon.") prerenders to `build/client/index.html`. `docs/stack.md` updated to match.
- 2026-11-24 — Deployment pipeline — Cloudflare **Workers static assets** (not Pages), deployed by **Workers Builds** from `master`: `npm run ci` (lint, typecheck, format check, build) then `npx wrangler deploy`. Build settings live in the Cloudflare dashboard; hosting settings in `wrangler.jsonc`. `404.html` is a copy of the SPA fallback, so unknown URLs return a real 404 (needs JavaScript to show text for now). `public/_headers` sets asset caching and basic security headers. Live at rollbard.randomgeekdom.workers.dev; attaching rollbard.com moved to the DNS item. Found the domain pointing at a dead Azure Static Web App, with no MX records.
- 2026-11-28 — Move DNS to Cloudflare — rollbard.com's nameservers at Hover now point to Cloudflare (`collins`/`uriah.ns.cloudflare.com`; zone on the Free plan). Hover's three records (Azure A, Azure `www` CNAME, Azure TXT token) were not carried over. No email for now: null MX, SPF `-all` and DMARC `p=reject` stop spoofing. `rollbard.com` is attached to the Worker as a custom domain via `routes` in `wrangler.jsonc`; `www` is a proxied `AAAA 100::` placeholder with a Redirect Rule (301 to `https://rollbard.com/…`, query string kept). Always Use HTTPS is on. `workers_dev` is off; per-version preview URLs stay on. Cloudflare's AI-crawler settings were left at their defaults (allow). DNSSEC and HSTS added as Phase 5 items.
- 2026-11-29 — Visual identity — Logo is a d20 inside an open scroll (chosen over a d20 crest, a menu-window wordmark and a pip-R die; then over a wrapped scroll and a die-as-seal), with the die in colour rather than ink. Wordmark: "ROLLBARD" in Chakra Petch 700 over spaced "STUDIOS" in Atkinson Hyperlegible Next, outlined to paths. Palette: cobalt `#2340C8` (lead), copper `#D9773A`, star green `#3BE27A` (main action only), ink `#15172B`, paper `#F7F4EE`, parchment `#F3D9B8`; darker copper/green variants for text in the light theme. Fonts self-hosted via Fontsource. Notched corners are the recurring shape. All logos, favicons (SVG + ICO, simplified mark) and app icons (mark on cobalt) are generated by `npm run brand` (`scripts/build-brand.js`, using opentype.js and sharp) and committed. Tokens in `app/styles/tokens.css`; rules in `docs/brand.md` section 8.
- 2026-11-30 — Design system basics — Notch on two corners (top-left, bottom-right) as the global `notch` class (`app/styles/notch.css`): the shape is drawn on ::before/::after layers so content isn't clipped, and the focus ring is stacked drop-shadows that follow the cut. Components in `app/components/`: SiteLayout (Header, Footer, skip link; `handle = { bare: true }` opts out), Logo, ThemeToggle, Button (primary/go/secondary; renders Link, a or button), Card (whole-card link via the title), Tag, Panel (parchment), Container. Theme colours use `light-dark()`; the OS decides until the toggle saves a choice in localStorage, applied as `data-theme` by an inline head script before paint. `npm run brand` also writes `lockup.svg` with the wordmark in `currentColor`, inlined by `<Logo>`, so the logo follows the toggle. `theme-color` stays cobalt (one value). Nav and footer links live in `app/site.ts` and show only when `live`, so none show yet. `/styleguide` shows every component (noindex, unlinked). The home page sits in the shell with the tagline as its `h1`. Added a New tagline item.
- 2026-12-01 — New tagline — Mission line is now "Games built from the rules up." (chosen over name-based lines like "Roll the dice. Tell the tale." and variations like "We build games from the rules up."). Updated `docs/brand.md` §2 (old line and its alternates removed; new alternates on file), the home page `h1` and meta description.
- 2026-12-01 — Home page — Hero (eyebrow "Tabletop RPGs · Arcade games", the tagline as `h1`, a lede, a cobalt "See what we're making" button that jumps to the games, and the logo's d20 as artwork), "What we're making" with a `Card` per game (type and status tags, pitch, "Where it's at" line), and "How we work" (Mechanics first / Designed, then refined). The game cards don't link yet (no game pages). Signup and devlog slots are left to their own items, and the go button is saved for the signup. Built the games content pipeline early: `content/games/*.md` front matter, read by `app/lib/games.server.ts` (gray-matter + Zod) in the route `loader` at prerender. Placeholder covers drawn in code (`app/games/covers.tsx`). Mockup: claude.ai artifact "Rollbard home page design".
- 2026-12-03 — Games index — `/games` (`app/routes/games._index/`) lists every game with two filter groups, Kind (All · Tabletop · Video) and Status (All · In development · Planned · Released). Each button shows how many games it would show, given the other filter. Filters live in the URL (`?type=…&status=…`) as plain links, so filtered views can be shared and the back button works. The page is prerendered with every game, and filters apply only after hydration (`useSyncExternalStore`), so with JavaScript off everything shows. Empty results get a plain message and a "Show all games" link. Added a third status, `planned`, with a cobalt tag; planned games show on `/games` but not the home page. Five planned games added: After the Ends (Terra Machina adventure), Factions (system-neutral supplement for factions and reputation), Vigilant City (superhero RPG on the Terra Machina rules), The Wizard's Apprentice (JRPG-style video game built on Terra Machina, made in RPG Maker, though the pitch doesn't say so) and Nightmare World (Terra Machina supplement). Their pitches are placeholders for now. New optional `label` front matter replaces the type tag text (e.g. "Terra Machina adventure"). Games without art get a generated blank cover with their name. The game card moved to `app/games/GameCard.tsx`, shared by `/` and `/games`. Games is now live in the header nav.

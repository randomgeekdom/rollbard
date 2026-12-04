import type { Config } from "@react-router/dev/config";

import { gamePagePaths } from "./app/lib/games.server";

export default {
  // Static site: no server at runtime. Every route is prerendered to HTML at build time.
  ssr: false,
  // Fixed URLs, plus one page per game that has one (dynamic routes aren't found on their own).
  prerender: ({ getStaticPaths }) => [...getStaticPaths(), ...gamePagePaths()],
} satisfies Config;

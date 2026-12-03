import { readdirSync, readFileSync } from "node:fs";
import { basename, join } from "node:path";
import matter from "gray-matter";
import { z } from "zod";

/**
 * Games from `content/games/*.md`, read at build time (prerender). The file name
 * is the slug. Front matter is checked here, so a typo fails the build instead of
 * reaching the page. The Markdown body is for the game's own page (not used yet).
 */
const frontMatter = z.object({
  title: z.string().min(1),
  type: z.enum(["tabletop", "video"]),
  /** Replaces the type's tag text, e.g. "Terra Machina adventure" for a supplement. */
  label: z.string().min(1).optional(),
  /** planned: announced, not started. Planned games show on /games but not the home page. */
  status: z.enum(["planned", "in-development", "released"]),
  /** One or two sentences: what the game is. */
  pitch: z.string().min(1),
  /** Where it's at, in plain words. */
  statusNote: z.string().min(1),
  /** Sort order on lists, lowest first. */
  order: z.number().int(),
});

export type Game = z.infer<typeof frontMatter> & { slug: string };

const dir = join(process.cwd(), "content", "games");

export function getGames(): Game[] {
  return readdirSync(dir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const { data } = matter(readFileSync(join(dir, file), "utf8"));
      const parsed = frontMatter.safeParse(data);
      if (!parsed.success) {
        throw new Error(`content/games/${file}: ${z.prettifyError(parsed.error)}`);
      }
      return { ...parsed.data, slug: basename(file, ".md") };
    })
    .sort((a, b) => a.order - b.order);
}

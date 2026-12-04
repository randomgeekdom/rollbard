import { readdirSync, readFileSync } from "node:fs";
import { basename, join } from "node:path";
import matter from "gray-matter";
import rehypeStringify from "rehype-stringify";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";
import { z } from "zod";

/**
 * Games from `content/games/*.md`, read at build time (prerender). The file name
 * is the slug. Front matter is checked here, so a typo fails the build instead of
 * reaching the page. A game gets its own page (/games/:slug) once its Markdown
 * file has body text; until then its cards don't link anywhere.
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
  /** Formats or platforms, e.g. [PDF, Print] or [Browser, iOS]. */
  formats: z.array(z.string().min(1)).default([]),
  /** Where to get it (stores). Empty means it isn't out yet. */
  links: z.array(z.object({ label: z.string().min(1), url: z.url() })).default([]),
  /** Screenshots and art, kept in public/games/<slug>/. */
  media: z.array(z.object({ src: z.string().startsWith("/"), alt: z.string().min(1) })).default([]),
});

export type Game = z.infer<typeof frontMatter> & { slug: string; hasPage: boolean };
export type GameWithBody = Game & { html: string };

const dir = join(process.cwd(), "content", "games");

/** The page's own h2 ("About the game") sits above the body, so body headings move down a level. */
function rehypeShiftHeadings() {
  return (tree: Node) => {
    const visit = (node: Node) => {
      const match = node.type === "element" && /^h([1-5])$/.exec(node.tagName ?? "");
      if (match) node.tagName = `h${Number(match[1]) + 1}`;
      node.children?.forEach(visit);
    };
    visit(tree);
  };
}

type Node = { type: string; tagName?: string; children?: Node[] };

const markdown = unified()
  .use(remarkParse)
  .use(remarkRehype)
  .use(rehypeShiftHeadings)
  .use(rehypeStringify);

function readGame(file: string): { game: Game; body: string } {
  const { data, content } = matter(readFileSync(join(dir, file), "utf8"));
  const parsed = frontMatter.safeParse(data);
  if (!parsed.success) {
    throw new Error(`content/games/${file}: ${z.prettifyError(parsed.error)}`);
  }
  const body = content.trim();
  return { game: { ...parsed.data, slug: basename(file, ".md"), hasPage: body.length > 0 }, body };
}

function readAll() {
  return readdirSync(dir)
    .filter((file) => file.endsWith(".md"))
    .map(readGame)
    .sort((a, b) => a.game.order - b.game.order);
}

/** Every game for lists, without the page body. */
export function getGames(): Game[] {
  return readAll().map(({ game }) => game);
}

/** One game with its body as HTML, or undefined if it has no page. */
export function getGame(slug: string): GameWithBody | undefined {
  const found = readAll().find(({ game }) => game.slug === slug && game.hasPage);
  return found && { ...found.game, html: String(markdown.processSync(found.body)) };
}

/** URLs of every game page, for prerendering. */
export function gamePagePaths(): string[] {
  return getGames()
    .filter((game) => game.hasPage)
    .map((game) => `/games/${game.slug}`);
}

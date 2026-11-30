// Generates the Rollbard brand assets: the die-in-scroll mark, the outlined wordmark,
// lockups, favicons and app icons. Run with `npm run brand` and commit the output.
// The geometry here is the source of truth; edit it here, not in the generated files.
import { Buffer } from "node:buffer";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import opentype from "opentype.js";
import sharp from "sharp";

const BRAND_DIR = "app/assets/brand";
const PUBLIC_DIR = "public";

const C = {
  cobalt: "#2340c8",
  cobaltLight: "#3556e0",
  copper: "#d9773a",
  copperDeep: "#a4521f",
  edge: "#7a3b14",
  parchment: "#f3d9b8",
  paper: "#f7f4ee",
  ink: "#15172b",
};

// The d20, drawn in a 100×100 box: hexagon, facet lines, centre facet, spark.
const HEX = "50,2 91.6,26 91.6,74 50,98 8.4,74 8.4,26";
const FACETS =
  "M50,2V24M91.6,26L50,24L8.4,26M91.6,26L74,65L91.6,74M50,98L74,65M50,98L26,65L8.4,74M8.4,26L26,65";
const CENTRE = "50,24 74,65 26,65";
const SPARK = "M50,39Q52,49 62,51.5Q52,54 50,64Q48,54 38,51.5Q48,49 50,39Z";
const SPARK_BIG = "M50,30Q53,49 72,53Q53,57 50,76Q47,57 28,53Q47,49 50,30Z";

// The scroll, in a 120×120 box: parchment sheet with a roll at the top and bottom.
const SHEET = 'x="22" y="14" width="76" height="92"';
const ROLL_TOP = 'x="12" y="6" width="96" height="17" rx="8.5"';
const ROLL_BOTTOM = 'x="12" y="97" width="96" height="17" rx="8.5"';

/** Full-colour mark. `simple` drops outlines and facet lines for sizes under 48px. */
function markBody({ simple = false } = {}) {
  const stroke = simple ? "" : ` stroke="${C.edge}" stroke-width="2.5"`;
  const die = simple
    ? `<g transform="translate(28 28) scale(.64)"><polygon points="${HEX}" fill="${C.cobalt}"/><path d="${SPARK_BIG}" fill="${C.copper}"/></g>`
    : `<g transform="translate(30 30) scale(.6)"><polygon points="${HEX}" fill="${C.cobalt}"/><path d="${FACETS}" fill="none" stroke="${C.paper}" stroke-opacity=".5" stroke-width="3" stroke-linejoin="round"/><polygon points="${CENTRE}" fill="${C.cobaltLight}"/><path d="${SPARK}" fill="${C.copper}"/></g>`;
  return (
    `<rect ${SHEET} fill="${C.parchment}"${stroke}/>` +
    `<rect ${ROLL_TOP} fill="${C.copperDeep}"${stroke}/>` +
    `<rect ${ROLL_BOTTOM} fill="${C.copperDeep}"${stroke}/>` +
    die
  );
}

/** One-colour mark: the sheet is an outline, the die is solid with its details cut out. */
function monoBody(colour, id) {
  return (
    `<mask id="${id}"><rect width="120" height="120" fill="#fff"/>` +
    `<g transform="translate(30 30) scale(.6)"><path d="${FACETS}" fill="none" stroke="#000" stroke-width="4" stroke-linejoin="round"/><polygon points="${CENTRE}" fill="none" stroke="#000" stroke-width="4" stroke-linejoin="round"/><path d="${SPARK}" fill="#000"/></g></mask>` +
    `<rect ${SHEET} fill="none" stroke="${colour}" stroke-width="5"/>` +
    `<rect ${ROLL_TOP} fill="${colour}"/><rect ${ROLL_BOTTOM} fill="${colour}"/>` +
    `<g mask="url(#${id})"><g transform="translate(30 30) scale(.6)"><polygon points="${HEX}" fill="${colour}"/></g></g>`
  );
}

// Without a label the SVG is decorative (aria-hidden), for inlining inside an element that is labelled.
function svg(viewBox, body, label) {
  const a11y = label ? `role="img" aria-label="${label}"` : `aria-hidden="true"`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" ${a11y}>${body}</svg>\n`;
}

// Wordmark: "ROLLBARD" in Chakra Petch 700 over "STUDIOS" in Atkinson Hyperlegible Next.
const display = loadFont("@fontsource/chakra-petch/files/chakra-petch-latin-700-normal.woff");
const text = loadFont(
  "@fontsource/atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-400-normal.woff",
);

function loadFont(path) {
  const buf = readFileSync(`node_modules/${path}`);
  return opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
}

/** Lays out a line with tracking (in em) and returns its outlined path and width. */
function line(font, str, size, tracking, x, y) {
  const path = new opentype.Path();
  const glyphs = font.stringToGlyphs(str);
  const scale = size / font.unitsPerEm;
  let cursor = x;
  glyphs.forEach((glyph, i) => {
    path.extend(glyph.getPath(cursor, y, size));
    cursor += glyph.advanceWidth * scale;
    if (i < glyphs.length - 1) {
      cursor += font.getKerningValue(glyph, glyphs[i + 1]) * scale + tracking * size;
    }
  });
  return { d: pathData(path), width: cursor - x, box: path.getBoundingBox() };
}

// opentype.js's own toPathData() can emit "NaN" for some coordinates, so serialise by hand.
function pathData(path) {
  const n = (v) => String(Math.round(v * 100) / 100);
  return path.commands
    .map((c) => {
      switch (c.type) {
        case "M":
        case "L":
          return `${c.type}${n(c.x)} ${n(c.y)}`;
        case "Q":
          return `Q${n(c.x1)} ${n(c.y1)} ${n(c.x)} ${n(c.y)}`;
        case "C":
          return `C${n(c.x1)} ${n(c.y1)} ${n(c.x2)} ${n(c.y2)} ${n(c.x)} ${n(c.y)}`;
        default:
          return "Z";
      }
    })
    .join("");
}

const NAME_SIZE = 56;
const name = line(display, "ROLLBARD", NAME_SIZE, 0.02, 0, 0);
const studiosSize = 19;
// Spread "STUDIOS" so it runs the full width of "ROLLBARD".
const plain = line(text, "STUDIOS", studiosSize, 0, 0, 0);
const studiosTracking = (name.box.x2 - name.box.x1 - plain.width) / (6 * studiosSize);
const studios = line(text, "STUDIOS", studiosSize, studiosTracking, name.box.x1, 26);

function wordmark(colour, dx = 0, dy = 0) {
  return `<g transform="translate(${dx} ${dy})" fill="${colour}"><path d="${name.d}"/><path d="${studios.d}"/></g>`;
}

const wmX1 = name.box.x1;
const wmY1 = name.box.y1;
const wmW = name.box.x2 - name.box.x1;
const wmH = studios.box.y2 - name.box.y1;

// Lockup: mark on the left at the wordmark's height plus a little, wordmark beside it.
const MARK = 120;
const markSize = wmH * 1.35;
const gap = markSize * 0.18;
const lockW = markSize + gap + wmW;
const lockH = markSize;
const wmOffsetY = (lockH - wmH) / 2 - wmY1;
const wmOffsetX = markSize + gap - wmX1;

function lockup(colour) {
  return `<g transform="scale(${(markSize / MARK).toFixed(4)})">${markBody()}</g>${wordmark(colour, wmOffsetX, wmOffsetY)}`;
}

const r = (n) => Number(n.toFixed(2));
const files = {
  "mark.svg": svg("0 0 120 120", markBody(), "Rollbard Studios"),
  "mark-small.svg": svg("0 0 120 120", markBody({ simple: true }), "Rollbard Studios"),
  "mark-ink.svg": svg("0 0 120 120", monoBody(C.ink, "k"), "Rollbard Studios"),
  "mark-paper.svg": svg("0 0 120 120", monoBody(C.paper, "k"), "Rollbard Studios"),
  "wordmark-ink.svg": svg(
    `${r(wmX1)} ${r(wmY1)} ${r(wmW)} ${r(wmH)}`,
    wordmark(C.ink),
    "Rollbard Studios",
  ),
  "wordmark-paper.svg": svg(
    `${r(wmX1)} ${r(wmY1)} ${r(wmW)} ${r(wmH)}`,
    wordmark(C.paper),
    "Rollbard Studios",
  ),
  "lockup-ink.svg": svg(`0 0 ${r(lockW)} ${r(lockH)}`, lockup(C.ink), "Rollbard Studios"),
  "lockup-paper.svg": svg(`0 0 ${r(lockW)} ${r(lockH)}`, lockup(C.paper), "Rollbard Studios"),
  // Themeable lockup for the site: the wordmark takes the text colour. Inlined by <Logo>.
  "lockup.svg": svg(`0 0 ${r(lockW)} ${r(lockH)}`, lockup("currentColor")),
};

mkdirSync(BRAND_DIR, { recursive: true });
for (const [file, content] of Object.entries(files)) writeFileSync(`${BRAND_DIR}/${file}`, content);

// Favicons. The SVG and ICO use the simplified mark on a transparent ground.
writeFileSync(`${PUBLIC_DIR}/favicon.svg`, files["mark-small.svg"]);

const png = (svgText, size) =>
  sharp(Buffer.from(svgText), { density: 72 * (size / 120) * 4 })
    .resize(size, size)
    .png()
    .toBuffer();

const icoSizes = [16, 32, 48];
const icoImages = await Promise.all(icoSizes.map((s) => png(files["mark-small.svg"], s)));
writeFileSync(`${PUBLIC_DIR}/favicon.ico`, ico(icoSizes, icoImages));

// App icons sit on a cobalt square, since iOS and Android fill transparency with black.
const tile = svg(
  "0 0 120 120",
  `<rect width="120" height="120" fill="${C.cobalt}"/><g transform="translate(18 18) scale(.7)">${markBody()}</g>`,
  "Rollbard Studios",
);
for (const [file, size] of [
  ["apple-touch-icon.png", 180],
  ["icon-192.png", 192],
  ["icon-512.png", 512],
]) {
  writeFileSync(`${PUBLIC_DIR}/${file}`, await png(tile, size));
}

/** Packs PNGs into an ICO file (PNG-compressed entries, supported by every current browser). */
function ico(sizes, images) {
  const header = Buffer.alloc(6 + 16 * images.length);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach((img, i) => {
    const e = 6 + 16 * i;
    header.writeUInt8(sizes[i] % 256, e);
    header.writeUInt8(sizes[i] % 256, e + 1);
    header.writeUInt16LE(1, e + 4);
    header.writeUInt16LE(32, e + 6);
    header.writeUInt32LE(img.length, e + 8);
    header.writeUInt32LE(offset, e + 12);
    offset += img.length;
  });
  return Buffer.concat([header, ...images]);
}

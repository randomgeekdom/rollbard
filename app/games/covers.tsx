import type { ReactNode } from "react";

/**
 * Placeholder cover art, drawn in code until each game has real art. 16:9,
 * decorative (the card title names the game).
 */
function TerraMachinaCover() {
  return (
    <svg viewBox="0 0 320 180" aria-hidden="true">
      <rect width="320" height="180" fill="#2340c8" />
      {/* A 32-bit-style menu window: notched top-left and bottom-right */}
      <polygon points="58,52 264,52 264,122 252,134 46,134 46,64" fill="#15172b" />
      <polygon
        points="61,56 260,56 260,120 250,130 50,130 50,66"
        fill="#1c2f9e"
        stroke="#f7f4ee"
        strokeWidth="2"
      />
      <text
        x="155"
        y="94"
        textAnchor="middle"
        fill="#f7f4ee"
        fontFamily="'Chakra Petch', sans-serif"
        fontWeight="700"
        fontSize="22"
        letterSpacing="2"
      >
        TERRA MACHINA
      </text>
      <text
        x="155"
        y="115"
        textAnchor="middle"
        fill="#f3d9b8"
        fontFamily="'Chakra Petch', sans-serif"
        fontWeight="500"
        fontSize="10"
        letterSpacing="3"
      >
        ▸ NEW GAME
      </text>
    </svg>
  );
}

function SuperSphereCover() {
  return (
    <svg viewBox="0 0 320 180" aria-hidden="true">
      <rect width="320" height="180" fill="#000000" />
      <polyline
        points="40,150 100,90 150,130 210,60 250,95 285,40"
        fill="none"
        stroke="#ffffff"
        strokeWidth="10"
      />
      <circle cx="100" cy="90" r="11" fill="#ffffff" />
      <polygon
        points="285,22 290,35 304,35 293,43 297,57 285,48 273,57 277,43 266,35 280,35"
        fill="#3be27a"
      />
      <text
        x="20"
        y="30"
        fill="#ffffff"
        fontFamily="'Chakra Petch', sans-serif"
        fontWeight="700"
        fontSize="18"
        letterSpacing="3"
      >
        SUPERSPHERE
      </text>
    </svg>
  );
}

const covers: Record<string, () => ReactNode> = {
  "terra-machina": TerraMachinaCover,
  supersphere: SuperSphereCover,
};

/** Stand-in for a game with no art yet (usually a planned one): its name on a blank menu window. */
function BlankCover({ title }: { title: string }) {
  return (
    <svg viewBox="0 0 320 180" aria-hidden="true">
      <rect width="320" height="180" fill="#15172b" />
      <polygon
        points="58,52 264,52 264,122 252,134 46,134 46,64"
        fill="none"
        stroke="#f7f4ee"
        strokeOpacity=".35"
        strokeWidth="2"
        strokeDasharray="6 5"
      />
      <text
        x="155"
        y="99"
        textAnchor="middle"
        fill="#f7f4ee"
        fontFamily="'Chakra Petch', sans-serif"
        fontWeight="700"
        fontSize={title.length > 18 ? 12 : title.length > 14 ? 16 : 19}
        letterSpacing={title.length > 18 ? 1 : 2}
      >
        {title.toUpperCase()}
      </text>
    </svg>
  );
}

export function GameCover({ slug, title }: { slug: string; title: string }) {
  const Cover = covers[slug];
  return Cover ? <Cover /> : <BlankCover title={title} />;
}

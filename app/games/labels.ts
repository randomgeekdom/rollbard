import type { Game } from "../lib/games.server";

export const typeLabel: Record<Game["type"], string> = {
  tabletop: "Tabletop RPG",
  video: "Video game",
};

export const statusLabel: Record<Game["status"], string> = {
  "in-development": "In development",
  released: "Released",
};

export const statusTone: Record<Game["status"], "dev" | "released"> = {
  "in-development": "dev",
  released: "released",
};

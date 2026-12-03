import type { ReactNode } from "react";

import styles from "./Tag.module.css";

type TagProps = {
  /** neutral: game type. planned: not started (cobalt). dev: in development (copper). released: out now (green). */
  tone?: "neutral" | "planned" | "dev" | "released";
  children: ReactNode;
};

/** Small notched label for a game's type and status. */
export function Tag({ tone = "neutral", children }: TagProps) {
  return <span className={`notch ${styles.tag} ${styles[tone]}`}>{children}</span>;
}

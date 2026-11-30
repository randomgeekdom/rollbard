import type { ReactNode } from "react";

import styles from "./Panel.module.css";

type PanelProps = {
  as?: "section" | "aside" | "div";
  className?: string;
  children: ReactNode;
};

/** Parchment block: the one warm call-out on a page (mailing list, free downloads). */
export function Panel({ as: Tag = "div", className, children }: PanelProps) {
  return (
    <Tag className={["notch", styles.panel, className].filter(Boolean).join(" ")}>{children}</Tag>
  );
}

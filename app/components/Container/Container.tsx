import type { ReactNode } from "react";

import styles from "./Container.module.css";

type ContainerProps = {
  /** "narrow" is reading width, for devlog posts and long text. */
  width?: "page" | "narrow";
  as?: "div" | "section" | "header" | "footer";
  className?: string;
  children: ReactNode;
};

/** Centres content at the page width with the side gutter. */
export function Container({
  width = "page",
  as: Tag = "div",
  className,
  children,
}: ContainerProps) {
  const classes = [styles.container, styles[width], className].filter(Boolean).join(" ");
  return <Tag className={classes}>{children}</Tag>;
}

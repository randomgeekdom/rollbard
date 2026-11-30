import type { ReactNode } from "react";
import { Link } from "react-router";

import styles from "./Card.module.css";

type CardProps = {
  title: string;
  /** Makes the whole card clickable; the link itself sits on the title. */
  to?: string;
  /** Image or artwork shown above the text. */
  media?: ReactNode;
  /** Usually <Tag>s. */
  tags?: ReactNode;
  headingLevel?: 2 | 3 | 4;
  className?: string;
  children?: ReactNode;
};

/** Notched surface for games, posts and downloads. */
export function Card({ title, to, media, tags, headingLevel = 3, className, children }: CardProps) {
  const Heading = `h${headingLevel}` as const;
  const classes = ["notch", styles.card, to && styles.linked, className].filter(Boolean).join(" ");
  return (
    <article className={classes}>
      {media && <div className={styles.media}>{media}</div>}
      <div className={styles.body}>
        {tags && <div className={styles.tags}>{tags}</div>}
        <Heading className={styles.title}>
          {to ? (
            <Link className={styles.link} to={to}>
              {title}
            </Link>
          ) : (
            title
          )}
        </Heading>
        {children && <div className={styles.text}>{children}</div>}
      </div>
    </article>
  );
}

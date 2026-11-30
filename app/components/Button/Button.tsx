import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { Link, type LinkProps } from "react-router";

import styles from "./Button.module.css";

type Common = {
  /** primary: cobalt. go: star green, for the one main action on a page. secondary: outline. */
  variant?: "primary" | "go" | "secondary";
  size?: "md" | "lg";
  className?: string;
  children: ReactNode;
};

type AsLink = Common & Omit<LinkProps, "className" | "children">;
type AsAnchor = Common &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children"> & {
    href: string;
    to?: never;
  };
type AsButton = Common &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
    to?: never;
    href?: never;
  };

export type ButtonProps = AsLink | AsAnchor | AsButton;

/**
 * Notched button. Renders a router Link with `to`, a plain <a> with `href`
 * (external links open in the same tab), otherwise a <button>.
 */
export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", className, children, ...rest } = props;
  const classes = ["notch", styles.button, styles[variant], styles[size], className]
    .filter(Boolean)
    .join(" ");

  if ("to" in rest && rest.to !== undefined) {
    return (
      <Link className={classes} {...(rest as Omit<AsLink, keyof Common>)}>
        {children}
      </Link>
    );
  }
  if ("href" in rest && rest.href !== undefined) {
    return (
      <a className={classes} {...(rest as Omit<AsAnchor, keyof Common>)}>
        {children}
      </a>
    );
  }
  const buttonProps = rest as Omit<AsButton, keyof Common>;
  return (
    <button className={classes} type="button" {...buttonProps}>
      {children}
    </button>
  );
}

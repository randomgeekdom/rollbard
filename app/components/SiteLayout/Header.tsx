import { Link, NavLink } from "react-router";

import { liveOnly, mainNav } from "../../site";
import { Logo } from "../Logo/Logo";
import { ThemeToggle } from "../ThemeToggle/ThemeToggle";
import styles from "./Header.module.css";

export function Header() {
  const links = liveOnly(mainNav);
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/" className={styles.home}>
          <Logo className={styles.logo} />
        </Link>
        {links.length > 0 && (
          <nav className={styles.nav} aria-label="Main">
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} className={styles.navLink}>
                {link.label}
              </NavLink>
            ))}
          </nav>
        )}
        <div className={styles.tools}>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

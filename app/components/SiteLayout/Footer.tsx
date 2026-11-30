import { Link } from "react-router";

import { useTheme } from "../../lib/theme";
import { liveOnly, studioLinks } from "../../site";
import styles from "./Footer.module.css";

/**
 * Site footer. The mailing list signup (Mailing list item) and social links
 * (Social links item) are added here when those items ship.
 */
export function Footer() {
  const { stored, setTheme } = useTheme();
  const links = liveOnly(studioLinks);
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        {links.length > 0 && (
          <nav className={styles.section} aria-label="Studio">
            <h2 className={styles.heading}>Studio</h2>
            <ul className={styles.list}>
              {links.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
        <div className={styles.small}>
          <span>© {new Date().getFullYear()} Rollbard Studios</span>
          {stored !== "system" && (
            <button type="button" className={styles.reset} onClick={() => setTheme(null)}>
              Use system theme
            </button>
          )}
        </div>
      </div>
    </footer>
  );
}

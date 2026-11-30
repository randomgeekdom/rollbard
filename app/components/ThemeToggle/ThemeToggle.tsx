import { useTheme } from "../../lib/theme";
import styles from "./ThemeToggle.module.css";

/**
 * Flips between light and dark, starting from whatever the visitor's system uses.
 * Before hydration both icons are in the HTML and CSS shows the right one, so the
 * prerendered button never shows the wrong icon.
 */
export function ThemeToggle() {
  const { effective, setTheme } = useTheme();
  const isDark = effective === "dark";
  return (
    <button
      type="button"
      className={`notch ${styles.toggle}`}
      aria-pressed={isDark}
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      <span className="sr-only">Dark theme</span>
      <svg className={styles.sun} viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
      <svg className={styles.moon} viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />
      </svg>
    </button>
  );
}

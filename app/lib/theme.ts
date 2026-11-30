import { useSyncExternalStore } from "react";

/**
 * Light/dark theme. With no saved choice the OS setting decides (CSS
 * `color-scheme: light dark`). A saved choice lives in localStorage and is applied
 * as data-theme on <html>, which pins `color-scheme` (see app/styles/tokens.css).
 */
export type Theme = "light" | "dark";

const KEY = "theme";
const EVENT = "rollbard:themechange";

/**
 * Runs inline in <head> before first paint so prerendered pages don't flash the
 * wrong theme. Keep it tiny and dependency-free.
 */
export const themeScript = `try{var t=localStorage.getItem("${KEY}");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

function readStored(): Theme | null {
  try {
    const value = localStorage.getItem(KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

const darkQuery = () => window.matchMedia("(prefers-color-scheme: dark)");

/** Saves a theme, or clears the choice with null to follow the OS again. */
export function setTheme(theme: Theme | null) {
  try {
    if (theme) localStorage.setItem(KEY, theme);
    else localStorage.removeItem(KEY);
  } catch {
    // Storage blocked: the choice still applies to this page view.
  }
  if (theme) document.documentElement.dataset.theme = theme;
  else delete document.documentElement.dataset.theme;
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(onChange: () => void) {
  const query = darkQuery();
  const onStorage = (event: StorageEvent) => {
    if (event.key !== KEY) return;
    const theme = readStored();
    if (theme) document.documentElement.dataset.theme = theme;
    else delete document.documentElement.dataset.theme;
    onChange();
  };
  query.addEventListener("change", onChange);
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onStorage);
  return () => {
    query.removeEventListener("change", onChange);
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onStorage);
  };
}

// Snapshots are strings so React can compare them: "<saved or system>:<effective>".
function getSnapshot() {
  const stored = readStored();
  const effective: Theme = stored ?? (darkQuery().matches ? "dark" : "light");
  return `${stored ?? "system"}:${effective}`;
}

const getServerSnapshot = () => "system:light";

export function useTheme() {
  const [stored, effective] = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot).split(
    ":",
  ) as ["system" | Theme, Theme];
  return { stored, effective, setTheme };
}

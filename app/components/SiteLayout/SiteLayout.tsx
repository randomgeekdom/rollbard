import type { ReactNode } from "react";
import { useMatches } from "react-router";

import { Footer } from "./Footer";
import { Header } from "./Header";
import styles from "./SiteLayout.module.css";

/** Route handle: `export const handle = { bare: true }` drops the header and footer. */
export type SiteHandle = { bare?: boolean };

/** Skip link, header, main and footer around every page. */
export function SiteLayout({ children }: { children: ReactNode }) {
  const bare = useMatches().some((match) => (match.handle as SiteHandle | undefined)?.bare);
  if (bare) return <>{children}</>;
  return (
    <div className={styles.shell}>
      <a className={styles.skip} href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className={styles.main}>
        {children}
      </main>
      <Footer />
    </div>
  );
}

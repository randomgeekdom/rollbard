/**
 * Site-wide links. A link shows in the header or footer only once its page exists
 * (`live: true`), so the live site never links to a 404. Each page's item flips
 * its flag.
 */
export type SiteLink = { label: string; to: string; live: boolean };

export const mainNav: SiteLink[] = [
  { label: "Games", to: "/games", live: false },
  { label: "Devlog", to: "/devlog", live: false },
  { label: "Free", to: "/free", live: false },
  { label: "About", to: "/about", live: false },
];

export const studioLinks: SiteLink[] = [
  { label: "Press", to: "/press", live: false },
  { label: "Contact", to: "/contact", live: false },
];

export const liveOnly = (links: SiteLink[]) => links.filter((link) => link.live);

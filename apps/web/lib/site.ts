// Facts shown on every page. Each comes from the current site (content-migration/);
// anything the team has not supplied is an [[OWNER: ...]] marker instead.

export const site = {
  name: "Sigra Race Development",
  tagline: "Gain the Victory",
  email: "sigraracedevelopment@gmail.com",
  phone: "503-572-7912",
  phoneHref: "tel:+15035727912",
  instagram: { handle: "@sigraracedev", url: "https://www.instagram.com/sigraracedev" },
} as const;

export type NavLink = { href: string; label: string };

export const mainNav: readonly NavLink[] = [
  { href: "/go-racing", label: "Go Racing" },
  { href: "/shop", label: "Shop" },
  { href: "/courses", label: "Courses" },
  { href: "/wired-to-win", label: "Wired to Win" },
  { href: "/sodi", label: "SODI" },
  { href: "/team", label: "Team" },
];

/** The eight services named on the current Go Racing page (docs/BRIEF.md section 4). */
export const services: readonly string[] = [
  "1:1 and Group Coaching",
  "Arrive and Drive",
  "Custom Built Race Packages",
  "Race with Sigra",
  "Kart Servicing and Repairs",
  "Kart Storage",
  "Buy SODI",
  "Sponsorship and Career Coaching",
];

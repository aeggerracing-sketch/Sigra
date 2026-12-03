// The colour tokens defined in app/globals.css, with their roles, for /styleguide.
// lib/tokens.test.ts checks every value here appears in globals.css.

export type ColourToken = {
  name: string;
  hex: string;
  role: string;
  source: string;
};

export const colours: readonly ColourToken[] = [
  { name: "asphalt", hex: "#1d1e20", role: "Page background", source: "Current site background" },
  { name: "pit", hex: "#0d141a", role: "Deep panels; text on orange", source: "Current site panels" },
  { name: "navy", hex: "#1a1f5d", role: "Feature bands", source: "Logo" },
  { name: "signal", hex: "#ff5e04", role: "Actions and highlights", source: "Logo" },
  { name: "signal-deep", hex: "#d85e1a", role: "Hover and pressed orange", source: "Current site buttons" },
  { name: "paddock", hex: "#dadce0", role: "Light band", source: "Current site light section" },
  { name: "chalk", hex: "#ffffff", role: "Text on dark", source: "Logo, current site text" },
  { name: "ink", hex: "#000000", role: "Text on light", source: "Logo" },
];

/** Text and background pairs the pages use, checked against WCAG AA on /styleguide. */
export const pairings: readonly { text: string; background: string; use: string }[] = [
  { text: "chalk", background: "asphalt", use: "Body text" },
  { text: "signal", background: "asphalt", use: "Highlights and links on dark" },
  { text: "pit", background: "signal", use: "Primary button" },
  { text: "pit", background: "signal-deep", use: "Primary button, hover" },
  { text: "chalk", background: "navy", use: "Feature band text" },
  { text: "signal", background: "navy", use: "Highlights on navy" },
  { text: "ink", background: "paddock", use: "Text on the light band" },
  { text: "chalk", background: "pit", use: "Text on deep panels" },
];

export function tokenHex(name: string): string {
  const t = colours.find((c) => c.name === name);
  if (!t) throw new Error(`unknown colour token: ${name}`);
  return t.hex;
}

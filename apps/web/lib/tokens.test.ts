import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { contrastRatio } from "./contrast";
import { colours, pairings, tokenHex } from "./tokens";

const css = readFileSync(path.join(__dirname, "..", "app", "globals.css"), "utf8");

describe("design tokens", () => {
  it.each(colours)("$name is defined in globals.css with the same value", ({ name, hex }) => {
    expect(css).toMatch(new RegExp(`--color-${name}:\\s*${hex};`, "i"));
  });

  it("defines no colour in globals.css that is missing from tokens.ts", () => {
    const defined = [...css.matchAll(/--color-([a-z-]+):\s*#/g)].map((m) => m[1]);
    expect(defined.sort()).toEqual(colours.map((c) => c.name).sort());
  });

  it.each(pairings)("$text on $background meets WCAG AA for normal text ($use)", ({ text, background }) => {
    expect(contrastRatio(tokenHex(text), tokenHex(background))).toBeGreaterThanOrEqual(4.5);
  });
});

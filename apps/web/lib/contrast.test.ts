import { describe, expect, it } from "vitest";
import { contrastRatio, hexToRgb, wcagLevel } from "./contrast";

describe("contrast", () => {
  it("parses hex colours", () => {
    expect(hexToRgb("#ff5e04")).toEqual([255, 94, 4]);
    expect(hexToRgb("1A1F5D")).toEqual([26, 31, 93]);
    expect(() => hexToRgb("#fff")).toThrow();
  });

  it("gives 21:1 for black on white and 1:1 for a colour on itself", () => {
    expect(contrastRatio("#000000", "#ffffff")).toBeCloseTo(21, 5);
    expect(contrastRatio("#ff5e04", "#ff5e04")).toBeCloseTo(1, 5);
  });

  it("is symmetric", () => {
    expect(contrastRatio("#ff5e04", "#1d1e20")).toBeCloseTo(contrastRatio("#1d1e20", "#ff5e04"), 10);
  });

  it("grades ratios", () => {
    expect(wcagLevel(7.2)).toBe("AAA");
    expect(wcagLevel(4.5)).toBe("AA");
    expect(wcagLevel(3.1)).toBe("AA large");
    expect(wcagLevel(2.9)).toBe("fail");
  });
});

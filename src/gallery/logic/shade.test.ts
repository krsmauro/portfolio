import { describe, expect, it } from "vitest";
import { wallShade } from "./shade";

describe("wallShade", () => {
  it("leaves the middle of a wall fully lit", () => {
    expect(wallShade(7, 2, 14, 4.2)).toBe(1);
  });

  it("darkens along the floor, more than halfway up the wall", () => {
    expect(wallShade(7, 0, 14, 4.2)).toBeLessThan(wallShade(7, 0.3, 14, 4.2));
    expect(wallShade(7, 0, 14, 4.2)).toBeLessThan(0.7);
  });

  it("darkens a bottom corner most of all", () => {
    expect(wallShade(0, 0, 14, 4.2)).toBeLessThan(wallShade(7, 0, 14, 4.2));
    expect(wallShade(14, 0, 14, 4.2)).toBeCloseTo(wallShade(0, 0, 14, 4.2));
  });

  it("leaves the ends alone on a round wall, which has no corners", () => {
    expect(wallShade(0, 2, 14, 4.2, false)).toBe(1);
    expect(wallShade(0, 0, 14, 4.2, false)).toBeCloseTo(wallShade(7, 0, 14, 4.2));
  });
});

import { describe, expect, it } from "vitest";
import { oklchToHex } from "./oklch";

describe("oklchToHex", () => {
  it("converts white and black", () => {
    expect(oklchToHex("oklch(1 0 0)")).toBe("#ffffff");
    expect(oklchToHex("oklch(0 0 0)")).toBe("#000000");
  });

  it("converts the ink and plaster tokens", () => {
    expect(oklchToHex("oklch(0.23 0.035 262)")).toBe("#141d2d");
    expect(oklchToHex(" oklch(0.955 0.012 85) ")).toBe("#f4f0e7");
  });

  it("reads the shortened form that the production CSS build writes", () => {
    expect(oklchToHex("oklch(95.5% .012 85)")).toBe("#f4f0e7");
    expect(oklchToHex("oklch(23% .035 262)")).toBe("#141d2d");
  });

  it("refuses anything that isn't an oklch() color", () => {
    expect(() => oklchToHex("#fff")).toThrow(/Not an oklch/);
    expect(() => oklchToHex("oklch(50%% 0.1 20)")).toThrow(/Not an oklch/);
  });
});

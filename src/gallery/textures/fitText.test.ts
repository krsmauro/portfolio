import { describe, expect, it } from "vitest";
import { fitText, type Measure } from "./fitText";

// Every character is 0.6 of the font size wide.
const measure: Measure = (text, size) => text.length * size * 0.6;

describe("fitText", () => {
  it("keeps the largest size when the text already fits on one line", () => {
    expect(fitText("Low Tide", { width: 600, maxLines: 1 }, { max: 60, min: 20 }, measure)).toEqual({
      size: 60,
      lines: ["Low Tide"],
    });
  });

  it("shrinks a long single word until it fits, instead of cutting it off", () => {
    const fitted = fitText("speech-to-sheets", { width: 300, maxLines: 2 }, { max: 80, min: 20 }, measure);
    expect(fitted.lines).toEqual(["speech-to-sheets"]);
    expect(measure("speech-to-sheets", fitted.size)).toBeLessThanOrEqual(300);
  });

  it("wraps onto more lines before it shrinks, up to the line limit", () => {
    const fitted = fitText("The Home Depot", { width: 400, maxLines: 2 }, { max: 60, min: 20 }, measure);
    expect(fitted.lines.length).toBe(2);
    expect(fitted.size).toBeGreaterThan(40);
  });

  it("goes below the minimum size rather than overflow", () => {
    const fitted = fitText("Supercalifragilistic", { width: 100, maxLines: 1 }, { max: 40, min: 20 }, measure);
    expect(fitted.size).toBeLessThan(20);
    expect(measure(fitted.lines[0], fitted.size)).toBeLessThanOrEqual(100);
  });
});

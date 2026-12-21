import { describe, expect, it } from "vitest";
import { wrapText } from "./wrapText";

// One unit per character, so widths are easy to count.
const measure = (s: string) => s.length;

describe("wrapText", () => {
  it("keeps short text on one line", () => {
    expect(wrapText("Low Tide", 20, measure)).toEqual(["Low Tide"]);
  });

  it("breaks between words when a line would be too wide", () => {
    expect(wrapText("Embers at Nightfall", 10, measure)).toEqual(["Embers at", "Nightfall"]);
  });

  it("gives a word wider than the line a line of its own", () => {
    expect(wrapText("a speech-to-sheets bot", 6, measure)).toEqual(["a", "speech-to-sheets", "bot"]);
  });

  it("returns no lines for empty text", () => {
    expect(wrapText("   ", 10, measure)).toEqual([]);
  });
});

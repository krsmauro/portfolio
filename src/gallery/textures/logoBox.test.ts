import { describe, expect, it } from "vitest";
import { logoBox } from "./logoBox";

const window = { w: 740, h: 1020 };

describe("logoBox", () => {
  it("keeps the logo's shape", () => {
    for (const aspect of [1, 2.5, 5.7, 0.6]) {
      const box = logoBox(aspect, window);
      expect(box.w / box.h).toBeCloseTo(aspect);
    }
  });

  it("gives a square mark and a wider logo the same area, while both fit", () => {
    const square = logoBox(1, window);
    const wide = logoBox(1.5, window);
    expect(wide.w * wide.h).toBeCloseTo(square.w * square.h);
    expect(square.w).toBeGreaterThan(window.w * 0.5);
  });

  it("keeps a long wordmark inside the window's side margins", () => {
    const box = logoBox(6, window);
    expect(box.w).toBeCloseTo(window.w * 0.8);
  });

  it("keeps a tall logo inside the window's top and bottom margins", () => {
    const box = logoBox(0.2, window);
    expect(box.h).toBeCloseTo(window.h * 0.55);
  });
});

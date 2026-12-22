import { describe, expect, it } from "vitest";
import { MOTION, staggerLength } from "./motionConfig";

/** No UI move makes a visitor wait longer than this. */
const UI_LIMIT = 0.8;

describe("MOTION", () => {
  it("keeps every single UI move under the limit", () => {
    const { panel, menu, hover, wipe, list, hud } = MOTION;
    for (const seconds of [panel.slide, panel.item, panel.close, menu.item, menu.close, hover.duration, wipe.half, list.item, hud.item]) {
      expect(seconds).toBeLessThanOrEqual(UI_LIMIT);
    }
  });

  it("opens a panel of six parts and the whole Works menu within the limit", () => {
    const { panel, menu } = MOTION;
    expect(panel.slide * 0.4 + staggerLength(panel, 6)).toBeLessThanOrEqual(UI_LIMIT);
    expect(staggerLength(menu, 11)).toBeLessThanOrEqual(UI_LIMIT);
  });

  it("swaps views with a wipe in and out within the limit", () => {
    expect(MOTION.wipe.half * 2).toBeLessThanOrEqual(UI_LIMIT);
  });

  it("keeps the camera's opening sweep under four seconds", () => {
    expect(MOTION.sweep.duration).toBeLessThan(4);
    expect(MOTION.sweep.settleFrom).toBeGreaterThan(0.5);
    expect(MOTION.sweep.settleFrom).toBeLessThan(1);
  });
});

describe("staggerLength", () => {
  it("is one move for one element, and grows by the stagger for each more", () => {
    expect(staggerLength({ item: 0.3, stagger: 0.1 }, 1)).toBeCloseTo(0.3);
    expect(staggerLength({ item: 0.3, stagger: 0.1 }, 4)).toBeCloseTo(0.6);
    expect(staggerLength({ item: 0.3, stagger: 0.1 }, 0)).toBeCloseTo(0.3);
  });
});

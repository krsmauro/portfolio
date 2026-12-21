import { describe, expect, it } from "vitest";
import { BODY } from "./body";
import { ankleOf, solveLeg } from "./legIk";

const reach = BODY.thigh + BODY.shin;

describe("solveLeg", () => {
  it("puts the ankle exactly on a target the leg can reach", () => {
    const foot = { forward: 0.25, height: 0.1, pitch: 0 };
    const ankle = ankleOf(solveLeg(0.9, foot));
    expect(ankle.forward).toBeCloseTo(0.25, 4);
    expect(0.9 + ankle.up).toBeCloseTo(0.1, 4);
  });

  it("bends the knee forward, never backward", () => {
    for (const forward of [-0.4, -0.1, 0, 0.2, 0.4]) {
      expect(solveLeg(0.8, { forward, height: 0.08, pitch: 0 }).knee).toBeGreaterThanOrEqual(0);
    }
  });

  it("straightens the leg toward a target out of reach instead of breaking", () => {
    const angles = solveLeg(reach + 0.5, { forward: 0, height: 0, pitch: 0 });
    expect(angles.knee).toBeCloseTo(0, 2);
    expect(angles.hip).toBeCloseTo(0, 2);
  });

  it("tilts the foot to the pitch the sole asks for, whatever the shin does", () => {
    const angles = solveLeg(0.85, { forward: 0.3, height: 0.09, pitch: 0.2 });
    expect(angles.hip - angles.knee + angles.ankle).toBeCloseTo(0.2);
  });
});

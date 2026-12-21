import { describe, expect, it } from "vitest";
import { fovFor } from "./fov";

/** How many degrees across a camera sees, from its vertical field of view. */
function horizontalFov(fovDeg: number, aspect: number): number {
  const half = Math.tan((fovDeg * Math.PI) / 360) * aspect;
  return (Math.atan(half) * 360) / Math.PI;
}

describe("fovFor", () => {
  it("keeps 50 degrees on a laptop screen", () => {
    expect(fovFor(1440 / 900)).toBe(50);
  });

  it("widens the view on a tall phone screen to keep 45 degrees across", () => {
    const aspect = 375 / 812;
    const fov = fovFor(aspect);
    expect(fov).toBeGreaterThan(50);
    expect(horizontalFov(fov, aspect)).toBeCloseTo(45);
  });

  it("never goes past 85 degrees, however narrow the screen", () => {
    expect(fovFor(0.2)).toBe(85);
  });
});

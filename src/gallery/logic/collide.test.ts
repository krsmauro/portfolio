import { describe, expect, it } from "vitest";
import { collide } from "./collide";
import type { World } from "./types";

const world: World = { roomRadius: 6, radius: 0.5, obstacles: [{ x: 0, z: 0, radius: 1 }] };

describe("collide", () => {
  it("leaves a free position alone", () => {
    expect(collide({ x: 3, z: 3 }, world)).toEqual({ x: 3, z: 3 });
  });

  it("stops the figure one radius inside the round wall, on the same line from the middle", () => {
    const p = collide({ x: 9, z: 12 }, world);
    expect(Math.hypot(p.x, p.z)).toBeCloseTo(5.5);
    expect(p.x / p.z).toBeCloseTo(9 / 12);
  });

  it("pushes the figure off the bench along the line from its center", () => {
    const p = collide({ x: 0.6, z: 0.8 }, world);
    expect(p.x).toBeCloseTo(0.9);
    expect(p.z).toBeCloseTo(1.2);
  });

  it("moves a figure standing on the bench's center out of it", () => {
    const p = collide({ x: 0, z: 0 }, world);
    expect(Math.hypot(p.x, p.z)).toBeCloseTo(1.5);
  });

  it("never leaves the room, whatever it is given", () => {
    for (const [x, z] of [[100, 0], [-40, -40], [0, -7], [5.9, 0]]) {
      const p = collide({ x, z }, world);
      expect(Math.hypot(p.x, p.z)).toBeLessThanOrEqual(5.5 + 1e-9);
    }
  });
});

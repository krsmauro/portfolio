import { describe, expect, it } from "vitest";
import { collide } from "./collide";
import type { World } from "./types";

const world: World = {
  width: 12,
  depth: 16,
  radius: 0.5,
  boxes: [{ x: 0, z: 0, halfX: 1, halfZ: 0.25 }],
};

describe("collide", () => {
  it("leaves a free position alone", () => {
    expect(collide({ x: 3, z: 3 }, world)).toEqual({ x: 3, z: 3 });
  });

  it("stops the figure one radius inside the east wall", () => {
    expect(collide({ x: 9, z: 3 }, world)).toEqual({ x: 5.5, z: 3 });
  });

  it("stops the figure in a corner on both axes", () => {
    expect(collide({ x: -20, z: -20 }, world)).toEqual({ x: -5.5, z: -7.5 });
  });

  it("pushes the figure off the side of the bench", () => {
    const p = collide({ x: 0, z: 0.5 }, world);
    expect(p.x).toBeCloseTo(0);
    expect(p.z).toBeCloseTo(0.75);
  });

  it("pushes the figure off a corner of the bench along the diagonal", () => {
    const p = collide({ x: 1.1, z: 0.35 }, world);
    expect(Math.hypot(p.x - 1, p.z - 0.25)).toBeCloseTo(0.5);
  });

  it("moves a center that is inside the bench out by the nearest side", () => {
    const p = collide({ x: 0.9, z: 0 }, world);
    expect(p).toEqual({ x: 1.5, z: 0 });
  });
});

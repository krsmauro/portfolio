import { describe, expect, it } from "vitest";
import { ROOM, TRACKS } from "./room";
import { spotFor } from "./spot";

describe("spotFor", () => {
  it("hangs a work's light from the track along its wall, in front of it", () => {
    const { from, to } = spotFor([ROOM.width / 2, 1.55, -2], -Math.PI / 2);
    expect(from[0]).toBeCloseTo(TRACKS.sideX);
    expect(from[2]).toBeCloseTo(-2);
    expect(from[1]).toBeLessThan(ROOM.height);
    expect(to[2]).toBe(-2);
  });

  it("lights the far wall from the track across it", () => {
    const { from } = spotFor([0, 1.75, -ROOM.depth / 2], 0);
    expect(from[2]).toBeCloseTo(TRACKS.northZ);
    expect(from[0]).toBeCloseTo(0);
  });
});

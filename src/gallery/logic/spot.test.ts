import { describe, expect, it } from "vitest";
import { facingCenter, onWall } from "./ring";
import { ROOM, TRACK } from "./room";
import { spotFor } from "./spot";

describe("spotFor", () => {
  it("hangs a work's light on the ring track, straight out from it, below the ceiling", () => {
    const { from, to } = spotFor(onWall(1.2, 1.55), facingCenter(1.2));
    expect(Math.hypot(from[0], from[2])).toBeCloseTo(TRACK.radius);
    expect(Math.atan2(from[0], from[2])).toBeCloseTo(1.2);
    expect(from[1]).toBeLessThan(ROOM.height);
    expect(to[1]).toBeCloseTo(1.6);
  });

  it("aims to the work's right when asked, to light its label too", () => {
    // On the far wall the visitor faces north, so the work's right is east (+x).
    const { to } = spotFor(onWall(Math.PI, 1.55), facingCenter(Math.PI), 0.25);
    expect(to[0]).toBeCloseTo(0.25);
  });
});

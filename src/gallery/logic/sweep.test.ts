import { describe, expect, it } from "vitest";
import { followPose } from "./camera";
import { ROOM } from "./room";
import { openingPose, sweepPose } from "./sweep";

const follow = followPose({ x: 0, z: 2.6 }, 0);

describe("sweepPose", () => {
  it("starts and ends looking at the title wall, across the room", () => {
    for (const t of [0, 1]) {
      const { eye, target } = sweepPose(t);
      expect(target[0]).toBeCloseTo(0);
      expect(target[2]).toBeLessThan(-ROOM.radius + 1);
      expect(eye[2]).toBeGreaterThan(0);
    }
  });

  it("passes the jobs on the east side before the paintings on the west", () => {
    expect(sweepPose(0.25).target[0]).toBeGreaterThan(ROOM.radius - 1);
    expect(sweepPose(0.75).target[0]).toBeLessThan(-ROOM.radius + 1);
  });
});

describe("openingPose", () => {
  it("is the sweep at first and the pose behind the figure at the end", () => {
    expect(openingPose(0, 0.7, follow)).toEqual(sweepPose(0));
    const end = openingPose(1, 0.7, follow);
    for (let i = 0; i < 3; i += 1) {
      expect(end.eye[i]).toBeCloseTo(follow.eye[i]);
      expect(end.target[i]).toBeCloseTo(follow.target[i]);
    }
  });

  it("keeps the camera inside the room the whole way", () => {
    for (let t = 0; t <= 1; t += 0.02) {
      const { eye } = openingPose(t, 0.7, follow);
      expect(Math.hypot(eye[0], eye[2])).toBeLessThan(ROOM.radius - 0.2);
      expect(eye[1]).toBeLessThan(ROOM.height);
    }
  });
});

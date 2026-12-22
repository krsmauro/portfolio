import { describe, expect, it } from "vitest";
import { normalOf } from "./focus";
import { besideOnWall, facingCenter, onWall, wallGap } from "./ring";
import { ROOM } from "./room";

describe("onWall", () => {
  it("puts angle 0 at the door (+z) and π/2 to the east (+x)", () => {
    const door = onWall(0, 1);
    expect(door[2]).toBeCloseTo(ROOM.radius);
    expect(door[1]).toBe(1);
    expect(onWall(Math.PI / 2, 1)[0]).toBeCloseTo(ROOM.radius);
  });
});

describe("facingCenter", () => {
  it("turns a work to face the middle, from anywhere on the ring", () => {
    for (const angle of [0, 1, 2.5, -1.2, -3]) {
      const n = normalOf(facingCenter(angle));
      expect(n.x).toBeCloseTo(-Math.sin(angle));
      expect(n.z).toBeCloseTo(-Math.cos(angle));
    }
  });
});

describe("wallGap", () => {
  it("is nothing where the panel touches and grows with the square of the distance", () => {
    expect(wallGap(0)).toBe(0);
    expect(wallGap(0.5)).toBeCloseTo(0.25 / (2 * ROOM.radius), 3);
  });
});

describe("besideOnWall", () => {
  const width = 0.72;
  const label = besideOnWall(width, 0.16, 0.3);
  const middle = { x: 0, z: ROOM.radius - wallGap(width / 2) };
  const d = Math.hypot(label.x - middle.x, middle.z - label.z);

  it("hangs the label on the curved wall, clear of the work's edge", () => {
    expect(d).toBeCloseTo(ROOM.radius - wallGap(0.15));
    expect(label.x).toBeGreaterThan(width / 2 + 0.16);
  });

  it("turns the label to face the middle of the room", () => {
    const n = normalOf(label.rotationY);
    expect(n.x).toBeCloseTo((middle.x - label.x) / d);
    expect(n.z).toBeCloseTo((middle.z - label.z) / d);
  });
});

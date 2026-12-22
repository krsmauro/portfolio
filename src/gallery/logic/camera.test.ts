import { describe, expect, it } from "vitest";
import { dampPose, followPose, keepEyeInRoom, mixPose } from "./camera";
import { focusPose, type View } from "./focus";
import { ROOM } from "./room";
import type { Piece } from "./types";

const painting: Piece = {
  id: "p",
  kind: "painting",
  index: 0,
  center: [0, 1.6, -7.97],
  rotationY: 0,
  width: 0.9,
  height: 1.2,
};

describe("followPose", () => {
  it("puts the camera behind and above a figure facing the paintings", () => {
    const { eye, target } = followPose({ x: 0, z: 2 }, 0);
    expect(eye[2]).toBeGreaterThan(2);
    expect(eye[1]).toBeGreaterThan(1.7);
    expect(target[2]).toBeLessThan(2);
  });

  it("looks over the figure's right shoulder, so the figure stands left of center", () => {
    for (const heading of [0, 1.1, -2.4]) {
      const figure = { x: 0.5, z: 1.5 };
      const { eye, target } = followPose(figure, heading);
      // The view's right, on the floor: the look direction turned a quarter to the right.
      const look = { x: target[0] - eye[0], z: target[2] - eye[2] };
      const right = { x: -look.z, z: look.x };
      const across = (figure.x - eye[0]) * right.x + (figure.z - eye[2]) * right.z;
      expect(across).toBeLessThan(0);
    }
  });

  it("keeps the camera inside the room when the figure backs into a wall", () => {
    const pose = keepEyeInRoom(followPose({ x: 1, z: ROOM.radius - 1.2 }, 0.3));
    expect(Math.hypot(pose.eye[0], pose.eye[2])).toBeLessThanOrEqual(ROOM.radius - 0.25 + 1e-9);
    expect(pose.eye[1]).toBeLessThan(ROOM.height);
  });
});

describe("dampPose", () => {
  it("moves part of the way, and all the way after a long time", () => {
    const a = { eye: [0, 0, 0] as [number, number, number], target: [0, 0, 0] as [number, number, number] };
    const b = { eye: [10, 0, 0] as [number, number, number], target: [0, 0, 10] as [number, number, number] };
    const step = dampPose(a, b, 4, 0.1);
    expect(step.eye[0]).toBeGreaterThan(0);
    expect(step.eye[0]).toBeLessThan(10);
    expect(dampPose(a, b, 4, 60).target[2]).toBeCloseTo(10);
  });
});

describe("focusPose", () => {
  const wide: View = { fovDeg: 50, aspect: 16 / 9, panelSide: "right", panelFraction: 0 };

  it("stands in front of the painting and looks at its center", () => {
    const { eye, target } = focusPose(painting, wide);
    expect(target).toEqual(painting.center);
    expect(eye[0]).toBeCloseTo(0);
    expect(eye[2]).toBeGreaterThan(painting.center[2] + 1);
  });

  it("shows the whole painting in the screen's height", () => {
    const { eye } = focusPose(painting, wide);
    const distance = eye[2] - painting.center[2];
    const visibleHalfHeight = distance * Math.tan((25 * Math.PI) / 180);
    expect(painting.height / 2).toBeLessThan(visibleHalfHeight);
  });

  it("moves the camera right, so the painting sits left of a panel on the right", () => {
    const { eye, target } = focusPose(painting, { ...wide, panelFraction: 0.35 });
    expect(target[0]).toBeGreaterThan(0);
    expect(eye[0]).toBeCloseTo(target[0]);
  });

  it("steps back on a narrow phone screen so the frame still fits across", () => {
    const phone = focusPose(painting, { fovDeg: 50, aspect: 0.5, panelSide: "bottom", panelFraction: 0 });
    const desk = focusPose(painting, wide);
    expect(phone.eye[2]).toBeGreaterThan(desk.eye[2]);
  });

  it("moves the camera down, so the painting sits above a panel at the bottom", () => {
    const { target } = focusPose(painting, { fovDeg: 50, aspect: 0.5, panelSide: "bottom", panelFraction: 0.5 });
    expect(target[1]).toBeLessThan(painting.center[1]);
  });
});

describe("mixPose", () => {
  it("returns the start at 0, the end at 1 and the middle at 0.5", () => {
    const a = { eye: [0, 0, 0] as [number, number, number], target: [2, 2, 2] as [number, number, number] };
    const b = { eye: [4, 0, 0] as [number, number, number], target: [2, 2, 6] as [number, number, number] };
    expect(mixPose(a, b, 0)).toEqual(a);
    expect(mixPose(a, b, 1)).toEqual(b);
    expect(mixPose(a, b, 0.5)).toEqual({ eye: [2, 0, 0], target: [2, 2, 4] });
  });
});

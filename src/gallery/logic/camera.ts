import { forwardOf } from "./angles";
import { ROOM } from "./room";
import type { Pose, Vec2, Vec3 } from "./types";

const FOLLOW = { back: 3.4, height: 2.2, ahead: 1.2, lookHeight: 1.3, shoulder: 0.6 };
const EYE_MARGIN = 0.25;

/**
 * Third person, over the right shoulder: behind, above and a little to the
 * right of the figure, so it stands left of center instead of hiding the view.
 */
export function followPose(position: Vec2, heading: number): Pose {
  const f = forwardOf(heading);
  // The figure's right, seen from behind it.
  const side = { x: -f.z * FOLLOW.shoulder, z: f.x * FOLLOW.shoulder };
  return {
    eye: [position.x - f.x * FOLLOW.back + side.x, FOLLOW.height, position.z - f.z * FOLLOW.back + side.z],
    target: [position.x + f.x * FOLLOW.ahead + side.x, FOLLOW.lookHeight, position.z + f.z * FOLLOW.ahead + side.z],
  };
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/** Stops the camera from backing through the round wall when the figure stands near it. */
export function keepEyeInRoom(pose: Pose): Pose {
  const [x, y, z] = pose.eye;
  const max = ROOM.radius - EYE_MARGIN;
  const scale = Math.min(1, max / Math.max(Math.hypot(x, z), 1e-9));
  return { eye: [x * scale, clamp(y, 0.3, ROOM.height - EYE_MARGIN), z * scale], target: pose.target };
}

function dampVec(current: Vec3, target: Vec3, factor: number): Vec3 {
  return [
    target[0] + (current[0] - target[0]) * factor,
    target[1] + (current[1] - target[1]) * factor,
    target[2] + (current[2] - target[2]) * factor,
  ];
}

/** Eases current toward target; the same speed at any frame rate. */
export function dampPose(current: Pose, target: Pose, lambda: number, dt: number): Pose {
  const factor = Math.exp(-lambda * dt);
  return { eye: dampVec(current.eye, target.eye, factor), target: dampVec(current.target, target.target, factor) };
}

function mixVec(a: Vec3, b: Vec3, t: number): Vec3 {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
}

/** The pose a share t of the way from a to b (0 is a, 1 is b). */
export function mixPose(a: Pose, b: Pose, t: number): Pose {
  return { eye: mixVec(a.eye, b.eye, t), target: mixVec(a.target, b.target, t) };
}

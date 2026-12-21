import type { Vec2 } from "./types";

/** The unit vector a heading faces. Heading 0 faces -z. */
export function forwardOf(heading: number): Vec2 {
  return { x: -Math.sin(heading), z: -Math.cos(heading) };
}

/** The heading that faces from one point to another. */
export function headingTo(from: Vec2, to: Vec2): number {
  return Math.atan2(-(to.x - from.x), -(to.z - from.z));
}

/** The same angle, between -PI and PI. */
export function wrapAngle(angle: number): number {
  return Math.atan2(Math.sin(angle), Math.cos(angle));
}

/** Turns from current toward desired by at most maxStep radians, the short way. */
export function turnToward(current: number, desired: number, maxStep: number): number {
  const difference = wrapAngle(desired - current);
  return current + Math.max(-maxStep, Math.min(maxStep, difference));
}

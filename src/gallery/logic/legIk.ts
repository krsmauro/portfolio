import { BODY } from "./body";
import type { Foot } from "./footPath";

/**
 * Joint rotations around the side axis, in radians. hip > 0 swings the thigh
 * forward, knee >= 0 bends the shin back, ankle tilts the foot from the shin.
 */
export type LegAngles = { hip: number; knee: number; ankle: number };

const REACH = BODY.thigh + BODY.shin;

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/**
 * Two-bone inverse kinematics in the side plane: the hip and knee angles that
 * put the ankle where the foot asks, and the ankle angle that sets the sole's
 * pitch. A target out of reach gets a straight leg pointing at it.
 */
export function solveLeg(hipHeight: number, foot: Foot): LegAngles {
  const forward = foot.forward;
  const down = hipHeight - foot.height;
  const distance = clamp(Math.hypot(forward, down), 0.05, REACH - 1e-6);
  const { thigh, shin } = BODY;
  const kneeInside = Math.acos(clamp((thigh * thigh + shin * shin - distance * distance) / (2 * thigh * shin), -1, 1));
  const knee = Math.PI - kneeInside;
  const toTarget = Math.atan2(forward, down);
  const thighOffset = Math.acos(clamp((thigh * thigh + distance * distance - shin * shin) / (2 * thigh * distance), -1, 1));
  const hip = toTarget + thighOffset;
  return { hip, knee, ankle: foot.pitch - (hip - knee) };
}

/** Where those angles put the ankle, relative to the hip: forward, and up (negative). For tests. */
export function ankleOf(angles: LegAngles): { forward: number; up: number } {
  const shinAngle = angles.hip - angles.knee;
  return {
    forward: BODY.thigh * Math.sin(angles.hip) + BODY.shin * Math.sin(shinAngle),
    up: -BODY.thigh * Math.cos(angles.hip) - BODY.shin * Math.cos(shinAngle),
  };
}

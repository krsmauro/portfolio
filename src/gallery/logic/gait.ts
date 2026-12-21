import { BODY } from "./body";
import { footAt, type Foot } from "./footPath";

export type Arm = { swing: number; elbow: number };

/**
 * Everything the mannequin's joints need for one frame. Lengths in meters,
 * angles in radians. Feet are relative to the hips (see footAt).
 */
export type GaitPose = {
  pelvisHeight: number;
  /** Sideways shift toward the leg that carries the weight. Positive is the figure's right. */
  pelvisSway: number;
  pelvisYaw: number;
  pelvisRoll: number;
  chestYaw: number;
  chestRoll: number;
  chestPitch: number;
  headYaw: number;
  headPitch: number;
  left: Foot;
  right: Foot;
  leftArm: Arm;
  rightArm: Arm;
};

const TAU = Math.PI * 2;
/** How far the hips drop at each heel strike, from their highest point. */
const BOB = 0.055;
const ARM_SWING = 0.36;

function arm(legPhase: number): Arm {
  // An arm swings forward while the leg on the same side swings back.
  const swing = -ARM_SWING * Math.cos(TAU * legPhase);
  return { swing, elbow: 0.22 + 0.32 * Math.max(0, swing) };
}

/** The walk at a point of its cycle: 0 is the left heel strike, 0.5 the right one. */
export function walkPose(phase: number): GaitPose {
  const left = TAU * phase;
  const yaw = -0.09 * Math.cos(left);
  const roll = -0.05 * Math.sin(left);
  return {
    pelvisHeight: BODY.standingHip - BOB * (1 + Math.cos(2 * left)) * 0.5,
    pelvisSway: -0.022 * Math.sin(left),
    pelvisYaw: yaw,
    pelvisRoll: roll,
    chestYaw: -yaw * 1.6,
    chestRoll: -roll * 0.6,
    chestPitch: 0.06,
    // The chest turns against the hips; the head turns back so the gaze stays ahead.
    headYaw: yaw * 0.6,
    headPitch: -0.04 + 0.015 * Math.cos(2 * left),
    left: footAt(phase),
    right: footAt(phase + 0.5),
    leftArm: arm(phase),
    rightArm: arm(phase + 0.5),
  };
}

/** Standing: weight drifting from foot to foot, breathing, an occasional glance. */
export function idlePose(time: number): GaitPose {
  const drift = Math.sin(TAU * 0.16 * time);
  const breath = Math.sin(TAU * 0.24 * time);
  const restArm: Arm = { swing: 0.04 + 0.01 * breath, elbow: 0.2 };
  return {
    pelvisHeight: BODY.standingHip - 0.004 * (1 + drift),
    pelvisSway: 0.014 * drift,
    pelvisYaw: 0.02 * drift,
    pelvisRoll: 0.025 * drift,
    chestYaw: -0.015 * drift,
    chestRoll: -0.02 * drift,
    chestPitch: 0.012 * breath,
    headYaw: 0.12 * Math.sin(TAU * 0.045 * time),
    headPitch: 0.03 * Math.sin(TAU * 0.07 * time),
    left: { forward: 0.03, height: BODY.ankleHeight, pitch: 0 },
    right: { forward: -0.04, height: BODY.ankleHeight, pitch: 0 },
    leftArm: restArm,
    rightArm: restArm,
  };
}

type Shape = number | { [key: string]: Shape };

function mix<T extends Shape>(a: T, b: T, t: number): T {
  if (typeof a === "number") return (a + ((b as number) - a) * t) as T;
  const out: Record<string, Shape> = {};
  for (const key of Object.keys(a)) out[key] = mix(a[key], (b as Record<string, Shape>)[key], t);
  return out as T;
}

/** a at w = 0, b at w = 1, every joint eased in between. */
export function blendPose(a: GaitPose, b: GaitPose, w: number): GaitPose {
  return mix(a as unknown as Shape, b as unknown as Shape, w) as unknown as GaitPose;
}

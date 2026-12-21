import { BODY } from "./body";

/**
 * Where a foot's ankle is, seen from the side: forward of the hip (meters),
 * height above the floor (meters), and the sole's pitch (radians, toes up > 0).
 */
export type Foot = { forward: number; height: number; pitch: number };

/** The share of a gait cycle that a foot spends on the floor. */
export const STANCE = 0.6;
/** Meters the body moves in one full cycle (two steps) at walking speed. */
export const STRIDE = 1.45;

const HEEL_PITCH = 0.25;
const TOE_PITCH = -0.6;
/** Within stance: the heel rolls until here, the toes take over from here. */
const HEEL_END = 0.15;
const TOE_START = 0.6;
/** How far forward of the hip the planted foot lands, as a share of its travel. */
const AHEAD = 0.43;
const CLEARANCE = 0.06;

export function smooth(t: number): number {
  const x = Math.min(1, Math.max(0, t));
  return x * x * (3 - 2 * x);
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * On the floor, the foot rolls heel, flat, then toe. The point touching the
 * floor moves back at the body's speed, so the foot never slides.
 */
function stanceFoot(t: number): Foot {
  const anchor = STANCE * STRIDE * (AHEAD - t);
  if (t < HEEL_END) {
    const pitch = HEEL_PITCH * (1 - smooth(t / HEEL_END));
    const heelX = anchor - BODY.heel;
    return {
      forward: heelX + BODY.heel * Math.cos(pitch) - BODY.ankleHeight * Math.sin(pitch),
      height: BODY.heel * Math.sin(pitch) + BODY.ankleHeight * Math.cos(pitch),
      pitch,
    };
  }
  if (t > TOE_START) {
    const pitch = TOE_PITCH * smooth((t - TOE_START) / (1 - TOE_START));
    const toeX = anchor + BODY.toe;
    return {
      forward: toeX - BODY.toe * Math.cos(pitch) - BODY.ankleHeight * Math.sin(pitch),
      height: -BODY.toe * Math.sin(pitch) + BODY.ankleHeight * Math.cos(pitch),
      pitch,
    };
  }
  return { forward: anchor, height: BODY.ankleHeight, pitch: 0 };
}

/** In the air, the foot swings from toe-off to the next heel strike, lifted to clear the floor. */
function swingFoot(s: number): Foot {
  const from = stanceFoot(1);
  const to = stanceFoot(0);
  const e = s * s * s * (s * (s * 6 - 15) + 10);
  const pitch = s < 0.45 ? lerp(from.pitch, 0.05, smooth(s / 0.45)) : lerp(0.05, to.pitch, smooth((s - 0.45) / 0.55));
  return {
    forward: lerp(from.forward, to.forward, e),
    height: lerp(from.height, to.height, s) + CLEARANCE * Math.sin(Math.PI * s),
    pitch,
  };
}

/** The foot at a point of its own cycle, from 0 (heel strike) to 1. */
export function footAt(phase: number): Foot {
  const p = phase - Math.floor(phase);
  return p < STANCE ? stanceFoot(p / STANCE) : swingFoot((p - STANCE) / (1 - STANCE));
}

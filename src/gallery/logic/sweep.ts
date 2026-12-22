import { mixPose } from "./camera";
import { ROOM } from "./room";
import type { Pose } from "./types";

const EYE = { back: 1.6, height: 2.3 };
const LOOK_HEIGHT = 1.7;

function smoothstep(from: number, to: number, x: number): number {
  const t = Math.min(1, Math.max(0, (x - from) / (to - from)));
  return t * t * (3 - 2 * t);
}

/**
 * The camera turning once round the room, t from 0 to 1: from just behind
 * the middle, looking across at the wall. It starts and ends on the title
 * wall and passes the jobs, on the east side, first.
 */
export function sweepPose(t: number): Pose {
  const angle = Math.PI - t * Math.PI * 2;
  const x = Math.sin(angle);
  const z = Math.cos(angle);
  const reach = ROOM.radius - 0.5;
  return {
    eye: [-x * EYE.back, EYE.height, -z * EYE.back],
    target: [x * reach, LOOK_HEIGHT, z * reach],
  };
}

/** The opening shot: the sweep, easing from settleFrom on into the pose behind the figure. */
export function openingPose(t: number, settleFrom: number, follow: Pose): Pose {
  return mixPose(sweepPose(t), follow, smoothstep(settleFrom, 1, t));
}

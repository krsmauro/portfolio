import { normalOf } from "./focus";
import { ROOM, TRACK } from "./room";
import type { Vec3 } from "./types";

/** How far below the ceiling a fixture's can hangs. */
const HANG_DOWN = 0.17;

export type SpotAim = { from: Vec3; to: Vec3 };

/**
 * Where the track spotlight for a work hangs and what it aims at: on the ring
 * track, straight out from the point it lights, so the beam falls from above
 * as in a gallery. along moves that point to the work's right, to take in its label.
 */
export function spotFor(center: Vec3, rotationY: number, along = 0): SpotAim {
  const n = normalOf(rotationY);
  const to: Vec3 = [center[0] + n.z * along, center[1] + 0.05, center[2] - n.x * along];
  const angle = Math.atan2(to[0], to[2]);
  return {
    from: [TRACK.radius * Math.sin(angle), ROOM.height - HANG_DOWN, TRACK.radius * Math.cos(angle)],
    to,
  };
}

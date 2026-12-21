import { normalOf } from "./focus";
import { ROOM, TRACKS } from "./room";
import type { Vec3 } from "./types";

/** How far below the ceiling a fixture's can hangs. */
const HANG_DOWN = 0.17;

export type SpotAim = { from: Vec3; to: Vec3 };

/**
 * Where the track spotlight for a work hangs and what it aims at. Side walls
 * light from the side tracks, the north wall from the north track, all in
 * front of the work so the beam falls on it from above, as in a gallery.
 */
export function spotFor(center: Vec3, rotationY: number): SpotAim {
  const n = normalOf(rotationY);
  const isSideWall = Math.abs(n.x) > 0.5;
  const out = isSideWall ? ROOM.width / 2 - TRACKS.sideX : ROOM.depth / 2 + TRACKS.northZ;
  return {
    from: [center[0] + n.x * out, ROOM.height - HANG_DOWN, center[2] + n.z * out],
    to: [center[0], center[1] + 0.05, center[2]],
  };
}

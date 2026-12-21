import { normalOf } from "./focus";
import type { Piece, Vec2 } from "./types";

const VIEWING_DISTANCE = 1.6;

/** Where a visitor stands to look at a piece: in front of it, on the floor. */
export function standingSpot(piece: Piece): Vec2 {
  const n = normalOf(piece.rotationY);
  return {
    x: piece.center[0] + n.x * VIEWING_DISTANCE,
    z: piece.center[2] + n.z * VIEWING_DISTANCE,
  };
}

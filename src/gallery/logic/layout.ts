import { ROOM } from "./room";
import type { Piece } from "./types";

const WALL_GAP = 0.03;
// Shown larger than the real 24 x 18 in, so they read from across the room.
const PAINTING = { width: 0.9, height: 1.2, centerY: 1.6, span: 9 };
const POSTER = { width: 1.35, height: 1.8, centerY: 1.75, span: 5, offsetZ: -1 };

/** count positions, evenly spaced over span, centered on 0. */
function spread(count: number, span: number): number[] {
  if (count === 1) return [0];
  const step = span / (count - 1);
  return Array.from({ length: count }, (_, i) => i * step - span / 2);
}

/** Paintings hang on the north wall, which faces the entrance. */
function placePaintings(ids: string[]): Piece[] {
  const xs = spread(ids.length, PAINTING.span);
  const z = -ROOM.depth / 2 + WALL_GAP;
  return ids.map((id, index) => ({
    id,
    kind: "painting",
    index,
    center: [xs[index], PAINTING.centerY, z],
    rotationY: 0,
    width: PAINTING.width,
    height: PAINTING.height,
  }));
}

/** Projects hang on the side walls: the first half east, the rest west. */
function placeProjects(ids: string[]): Piece[] {
  const eastCount = Math.ceil(ids.length / 2);
  const eastZs = spread(eastCount, POSTER.span);
  const westZs = spread(ids.length - eastCount || 1, POSTER.span);
  return ids.map((id, index) => {
    const isEast = index < eastCount;
    const z = (isEast ? eastZs[index] : westZs[index - eastCount]) + POSTER.offsetZ;
    const x = (isEast ? 1 : -1) * (ROOM.width / 2 - WALL_GAP);
    return {
      id,
      kind: "project",
      index,
      center: [x, POSTER.centerY, z],
      rotationY: isEast ? -Math.PI / 2 : Math.PI / 2,
      width: POSTER.width,
      height: POSTER.height,
    };
  });
}

/** Where every work hangs. The order of the ids is the order on the walls. */
export function layoutPieces(projectIds: string[], paintingIds: string[]): Piece[] {
  return [...placePaintings(paintingIds), ...placeProjects(projectIds)];
}

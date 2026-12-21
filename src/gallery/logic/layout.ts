import { ROOM } from "./room";
import type { Piece, PieceKind, Vec3 } from "./types";

/** What each kind of work measures on the wall, and the height of its center. */
export const HANG: Record<PieceKind, { width: number; height: number; centerY: number }> = {
  // The paintings are 24 x 18 in; hung about 1.3 times larger, so they read from the middle of the room.
  painting: { width: 0.6, height: 0.8, centerY: 1.55 },
  job: { width: 0.72, height: 0.9, centerY: 1.55 },
  featured: { width: 2.4, height: 1.35, centerY: 1.75 },
  about: { width: 1.2, height: 0.9, centerY: 1.6 },
};

/** Where each row of works hangs along its wall, in z: the middle and the length used. */
const PAINTING_ROW = { middle: -0.4, span: 9.6 };
const JOB_ROW = { middle: -0.6, span: 10.4 };
export const ABOUT_Z = 7.4;

const WEST_X = -ROOM.width / 2;
const EAST_X = ROOM.width / 2;
const NORTH_Z = -ROOM.depth / 2;

/** count positions along z, evenly spaced over span, starting at the entrance (largest z). */
function fromEntrance(count: number, row: { middle: number; span: number }): number[] {
  if (count === 1) return [row.middle];
  const step = row.span / (count - 1);
  return Array.from({ length: count }, (_, i) => row.middle + row.span / 2 - i * step);
}

function piece(id: string, kind: PieceKind, index: number, center: Vec3, rotationY: number): Piece {
  const { width, height } = HANG[kind];
  return { id, kind, index, center, rotationY, width, height };
}

export type Hanging = {
  /** In the order to hang them, starting at the entrance. */
  paintings: string[];
  /** Oldest first: the visitor walks forward in time toward the featured wall. */
  jobs: string[];
  featured: string;
  about: string;
};

/**
 * Where every work hangs. Centers sit on the wall's surface; each work faces
 * into the room. Paintings on the west wall, jobs on the east wall, the
 * featured work in the middle of the north wall, the about panel by the door.
 */
export function layoutPieces(hanging: Hanging): Piece[] {
  const paintingZs = fromEntrance(hanging.paintings.length, PAINTING_ROW);
  const jobZs = fromEntrance(hanging.jobs.length, JOB_ROW);
  return [
    piece(hanging.about, "about", 0, [EAST_X, HANG.about.centerY, ABOUT_Z], -Math.PI / 2),
    ...hanging.jobs.map((id, i) => piece(id, "job", i, [EAST_X, HANG.job.centerY, jobZs[i]], -Math.PI / 2)),
    piece(hanging.featured, "featured", 0, [0, HANG.featured.centerY, NORTH_Z], 0),
    ...hanging.paintings.map((id, i) =>
      piece(id, "painting", i, [WEST_X, HANG.painting.centerY, paintingZs[i]], Math.PI / 2),
    ),
  ];
}

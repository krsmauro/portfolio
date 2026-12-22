import { facingCenter, onWall, wallGap } from "./ring";
import type { Piece, PieceKind } from "./types";

/** What each kind of work measures on the wall, and the height of its center. */
export const HANG: Record<PieceKind, { width: number; height: number; centerY: number }> = {
  // The paintings are 24 x 18 in; hung about 1.3 times larger, so they read from the middle of the room.
  painting: { width: 0.6, height: 0.8, centerY: 1.55 },
  job: { width: 0.72, height: 0.9, centerY: 1.55 },
  // A project hangs as a framed print too, the same size as a job's.
  project: { width: 0.72, height: 0.9, centerY: 1.55 },
  // A small screen in a thin bezel, about the size of the framed prints beside it.
  screen: { width: 1.0, height: 0.5625, centerY: 1.6 },
  about: { width: 1.2, height: 0.9, centerY: 1.6 },
};

/**
 * Where things hang around the ring, as angles (see ROOM). Jobs run up the
 * east side from the door toward the title wall, paintings up the west side.
 * Past the paintings, the project hangs across the room from the screen.
 */
export const ARC = {
  about: 0.56,
  jobs: { from: 0.95, to: 2.52 },
  paintingsText: -0.56,
  paintings: { from: -0.98, to: -2.2 },
  project: -2.52,
  title: Math.PI,
} as const;

/** count angles, evenly spaced from arc.from to arc.to; one alone goes in the middle. */
function spread(count: number, arc: { from: number; to: number }): number[] {
  if (count === 1) return [(arc.from + arc.to) / 2];
  const step = (arc.to - arc.from) / (count - 1);
  return Array.from({ length: count }, (_, i) => arc.from + i * step);
}

function piece(id: string, kind: PieceKind, index: number, angle: number): Piece {
  const { width, height, centerY } = HANG[kind];
  // A flat work stands out from the curved wall just enough for its edges to touch it.
  // The about text is cut vinyl, bent onto the wall itself.
  const inset = kind === "about" ? 0 : wallGap(width / 2);
  return { id, kind, index, center: onWall(angle, centerY, inset), rotationY: facingCenter(angle), width, height };
}

export type Hanging = {
  /** In the order to hang them, starting by the door. */
  paintings: string[];
  /** Oldest first: the visitor walks forward in time toward the title wall. */
  jobs: string[];
  /** The job shown as a looping video instead of a framed logo. */
  screen: string;
  /** Work of Mauro's own, outside any job. */
  project: string;
  about: string;
};

/** Where every work hangs. Each faces the middle of the room; centers are the backs of the works. */
export function layoutPieces(hanging: Hanging): Piece[] {
  const jobAngles = spread(hanging.jobs.length, ARC.jobs);
  const paintingAngles = spread(hanging.paintings.length, ARC.paintings);
  return [
    piece(hanging.about, "about", 0, ARC.about),
    ...hanging.jobs.map((id, i) => piece(id, id === hanging.screen ? "screen" : "job", i, jobAngles[i])),
    ...hanging.paintings.map((id, i) => piece(id, "painting", i, paintingAngles[i])),
    piece(hanging.project, "project", 0, ARC.project),
  ];
}

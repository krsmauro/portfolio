import { paintings } from "../content/paintings";
import { projects } from "../content/projects";
import type { Painting, Project } from "../content/types";
import { layoutPieces } from "./logic/layout";
import type { Piece } from "./logic/types";

export type PieceContent =
  | { kind: "project"; project: Project; number: number }
  | { kind: "painting"; painting: Painting };

/** Every work in the room, placed on its wall. */
export const galleryPieces: Piece[] = layoutPieces(
  projects.map((p) => p.id),
  paintings.map((p) => p.id),
);

const projectsById = new Map(projects.map((p, i) => [p.id, { project: p, number: i + 1 }]));
const paintingsById = new Map(paintings.map((p) => [p.id, p]));
const piecesById = new Map(galleryPieces.map((p) => [p.id, p]));

export function findPiece(id: string): Piece | null {
  return piecesById.get(id) ?? null;
}

/** The project or painting that hangs in this place. */
export function contentOf(piece: Piece): PieceContent {
  if (piece.kind === "project") {
    const found = projectsById.get(piece.id);
    if (!found) throw new Error(`No project with id ${piece.id}`);
    return { kind: "project", ...found };
  }
  const painting = paintingsById.get(piece.id);
  if (!painting) throw new Error(`No painting with id ${piece.id}`);
  return { kind: "painting", painting };
}

export function titleOf(content: PieceContent): string {
  return content.kind === "project" ? content.project.title : content.painting.title;
}

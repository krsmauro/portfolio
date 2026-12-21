import { about } from "../content/about";
import { jobs } from "../content/jobs";
import { legalware } from "../content/legalware";
import { paintings } from "../content/paintings";
import type { About, Job, Painting } from "../content/types";
import { layoutPieces } from "./logic/layout";
import type { Piece } from "./logic/types";

export type PieceContent =
  | { kind: "job"; job: Job }
  | { kind: "painting"; painting: Painting }
  | { kind: "about"; about: About };

export const ABOUT_ID = "about";

/** Every work in the room, placed on its wall. Jobs hang oldest first, toward the featured one. */
export const galleryPieces: Piece[] = layoutPieces({
  paintings: paintings.map((p) => p.id),
  jobs: jobs.filter((j) => j.id !== legalware.id).map((j) => j.id).reverse(),
  featured: legalware.id,
  about: ABOUT_ID,
});

const jobsById = new Map(jobs.map((j) => [j.id, j]));
const paintingsById = new Map(paintings.map((p) => [p.id, p]));
const piecesById = new Map(galleryPieces.map((p) => [p.id, p]));

export function findPiece(id: string): Piece | null {
  return piecesById.get(id) ?? null;
}

/** The job, painting or about text that hangs in this place. */
export function contentOf(piece: Piece): PieceContent {
  if (piece.kind === "about") return { kind: "about", about };
  if (piece.kind === "painting") {
    const painting = paintingsById.get(piece.id);
    if (!painting) throw new Error(`No painting with id ${piece.id}`);
    return { kind: "painting", painting };
  }
  const job = jobsById.get(piece.id);
  if (!job) throw new Error(`No job with id ${piece.id}`);
  return { kind: "job", job };
}

export function titleOf(content: PieceContent): string {
  if (content.kind === "job") return content.job.company;
  if (content.kind === "painting") return content.painting.title;
  return "About me and this gallery";
}

/** The order of the Works menu: about first, then jobs newest first, then the paintings. */
export const menuOrder: string[] = [ABOUT_ID, ...jobs.map((j) => j.id), ...paintings.map((p) => p.id)];

import { about } from "../content/about";
import { bracelets } from "../content/bracelets";
import { jobs } from "../content/jobs";
import { legalware } from "../content/legalware";
import { paintings } from "../content/paintings";
import type { About, Job, Painting, Project } from "../content/types";
import { layoutPieces } from "./logic/layout";
import type { Piece } from "./logic/types";

export type PieceContent =
  | { kind: "job"; job: Job }
  | { kind: "painting"; painting: Painting }
  | { kind: "project"; project: Project }
  | { kind: "about"; about: About };

export const ABOUT_ID = "about";

/** Every work in the room, placed on the wall. Jobs hang oldest first; the latest plays as a video. */
export const galleryPieces: Piece[] = layoutPieces({
  paintings: paintings.map((p) => p.id),
  jobs: jobs.map((j) => j.id).reverse(),
  screen: legalware.id,
  project: bracelets.id,
  about: ABOUT_ID,
});

const jobsById = new Map(jobs.map((j) => [j.id, j]));
const paintingsById = new Map(paintings.map((p) => [p.id, p]));
const piecesById = new Map(galleryPieces.map((p) => [p.id, p]));

export function findPiece(id: string): Piece | null {
  return piecesById.get(id) ?? null;
}

/** The job, painting, project or about text that hangs in this place. */
export function contentOf(piece: Piece): PieceContent {
  if (piece.kind === "about") return { kind: "about", about };
  if (piece.kind === "project") {
    if (piece.id !== bracelets.id) throw new Error(`No project with id ${piece.id}`);
    return { kind: "project", project: bracelets };
  }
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
  if (content.kind === "project") return content.project.name;
  return "About me and this gallery";
}

/** The order of the Works menu: about first, then jobs newest first, the project, then the paintings. */
export const menuOrder: string[] = [ABOUT_ID, ...jobs.map((j) => j.id), bracelets.id, ...paintings.map((p) => p.id)];

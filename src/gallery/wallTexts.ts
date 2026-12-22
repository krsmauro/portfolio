import { about } from "../content/about";
import { ARC, HANG } from "./logic/layout";
import { facingCenter, onWall } from "./logic/ring";
import type { Vec3 } from "./logic/types";
import type { WallLine } from "./textures/wallText";

export type WallTextSpec = {
  lines: WallLine[];
  size: { width: number; height: number };
  align: "left" | "center";
  /** The middle of the text, on the wall; it bends round the wall from there. */
  position: Vec3;
  rotationY: number;
};

/** Vinyl stands this far off the plaster, so the two never flicker. */
export const ON_WALL = 0.003;

function at(angle: number, y: number): Pick<WallTextSpec, "position" | "rotationY"> {
  return { position: onWall(angle, y, ON_WALL), rotationY: facingCenter(angle) };
}

// DRAFT copy for Mauro to approve: the words painted on the walls.
export const WALL_TEXTS = {
  title: {
    lines: [
      { text: "Mauro Kraus", font: "display", weight: 800, size: 0.42, color: "ink", gap: 0 },
      { text: about.headline, font: "body", weight: 400, size: 0.1, color: "ink-soft", gap: 0.16 },
    ],
    size: { width: 4.6, height: 0.95 },
    align: "center",
    ...at(ARC.title, 3.2),
  },
  paintings: {
    lines: [
      { text: "Paintings", font: "display", weight: 700, size: 0.14, color: "ink", gap: 0 },
      { text: "Acrylic, joint compound and pigments on canvas, 2024 and 2025. Each is 24 × 18 in.", font: "body", weight: 400, size: 0.04, color: "ink-soft", gap: 0.05 },
    ],
    size: { width: 1.3, height: 0.5 },
    align: "left",
    ...at(ARC.paintingsText, 1.85),
  },
  about: {
    lines: [
      { text: "Work, 2018 to now", font: "display", weight: 700, size: 0.12, color: "ink", gap: 0 },
      { text: "Six roles, oldest first. Walk toward the far wall to move forward in time: the latest plays on the screen at the end.", font: "body", weight: 400, size: 0.04, color: "ink-soft", gap: 0.05 },
      { text: "About me and this gallery →", font: "display", weight: 600, size: 0.045, color: "ember", gap: 0.08 },
    ],
    size: { width: HANG.about.width, height: HANG.about.height },
    align: "left",
    ...at(ARC.about, HANG.about.centerY),
  },
} satisfies Record<string, WallTextSpec>;

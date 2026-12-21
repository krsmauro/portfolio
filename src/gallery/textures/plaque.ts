import type { CanvasTexture } from "three";
import { BODY_FONT, DISPLAY_FONT } from "../fonts";
import type { Theme } from "../theme";
import { drawLines, linesOf, makeCanvas, toTexture } from "./canvas";

/** Real plaques are about 2:1. In the room: 0.4 by 0.2 meters. */
export const PLAQUE_SIZE = { width: 0.4, height: 0.2 } as const;

const WIDTH = 640;
const HEIGHT = 320;
const PAD = 32;

export type PlaqueText = {
  title: string;
  details: string[];
  hint: string;
};

/** A museum wall label: title, a few details, and what clicking does. */
export function plaqueTexture(text: PlaqueText, theme: Theme): CanvasTexture {
  const { canvas, pen } = makeCanvas(WIDTH, HEIGHT);
  pen.fillStyle = theme.plaster;
  pen.fillRect(0, 0, WIDTH, HEIGHT);
  pen.fillStyle = theme.ink;

  pen.font = `700 42px ${DISPLAY_FONT}`;
  let y = drawLines(pen, linesOf(pen, text.title, WIDTH - PAD * 2).slice(0, 2), PAD, PAD - 4, 46);

  pen.font = `400 27px ${BODY_FONT}`;
  const details = text.details.flatMap((line) => linesOf(pen, line, WIDTH - PAD * 2));
  y = drawLines(pen, details.slice(0, 3), PAD, y + 8, 34);

  pen.fillStyle = theme.ember;
  pen.font = `600 24px ${DISPLAY_FONT}`;
  pen.fillText(text.hint, PAD, HEIGHT - PAD);

  return toTexture(canvas);
}

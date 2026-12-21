import type { CanvasTexture } from "three";
import { BODY_FONT, DISPLAY_FONT } from "../fonts";
import type { Theme } from "../theme";
import { drawLines, fitInto, linesOf, makeCanvas, toTexture } from "./canvas";

/** A museum wall label in meters: about 30 by 17 cm, a little larger than life so it reads on screen. */
export const LABEL_SIZE = { width: 0.3, height: 0.17 } as const;

const WIDTH = 720;
const HEIGHT = Math.round((WIDTH * LABEL_SIZE.height) / LABEL_SIZE.width);
const PAD = 40;
const TEXT_WIDTH = WIDTH - PAD * 2;
const GAP = 10;
const DETAIL_LINE = 36;
const DETAIL_FONT = `400 28px ${BODY_FONT}`;

export type LabelText = {
  title: string;
  /** Shorter lines under the title: role and dates, or year, technique and size. */
  details: string[];
};

/**
 * Black type on white board, like the labels beside works in a museum. The
 * title shrinks to fit, so a long name is never cut off.
 */
export function labelTexture(text: LabelText, theme: Theme): CanvasTexture {
  const { canvas, pen } = makeCanvas(WIDTH, HEIGHT);
  pen.fillStyle = "#fbfaf7";
  pen.fillRect(0, 0, WIDTH, HEIGHT);

  const titleFont = (size: number) => `700 ${size}px ${DISPLAY_FONT}`;
  const title = fitInto(pen, text.title, { width: TEXT_WIDTH, maxLines: 2 }, { max: 54, min: 30 }, titleFont);
  const titleHeight = title.lines.length * title.size * 1.08;
  pen.font = DETAIL_FONT;
  const room = Math.max(1, Math.floor((HEIGHT - PAD * 2 - titleHeight - GAP) / DETAIL_LINE));
  const details = text.details.flatMap((line) => linesOf(pen, line, TEXT_WIDTH)).slice(0, room);

  // Centered top to bottom, so a short label doesn't leave an empty board under it.
  const height = titleHeight + GAP + details.length * DETAIL_LINE;
  const top = Math.max(PAD - 6, (HEIGHT - height) / 2);
  pen.fillStyle = theme.ink;
  pen.font = titleFont(title.size);
  drawLines(pen, title.lines, PAD, top, title.size * 1.08);
  pen.fillStyle = theme["ink-soft"];
  pen.font = DETAIL_FONT;
  drawLines(pen, details, PAD, top + titleHeight + GAP, DETAIL_LINE);
  return toTexture(canvas);
}

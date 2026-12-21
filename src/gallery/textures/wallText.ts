import type { CanvasTexture } from "three";
import { BODY_FONT, DISPLAY_FONT } from "../fonts";
import type { Theme } from "../theme";
import { fitInto, linesOf, makeCanvas, toTexture } from "./canvas";

/** Pixels per meter of wall: sharp up close, but never wider than phones can load (4096 px). */
const PX_PER_M = 900;
const MAX_PX = 4096;

export type WallLine = {
  text: string;
  font: "display" | "body";
  weight: number;
  /** Letter height in meters on the wall. */
  size: number;
  color: keyof Theme;
  /** Space above this line, in meters. */
  gap: number;
};

/**
 * Lines of text painted straight on the wall, on a clear background. Each
 * line wraps to the width; a display line that can't wrap shrinks to fit.
 */
export function wallTextTexture(
  lines: WallLine[],
  size: { width: number; height: number },
  align: "left" | "center",
  theme: Theme,
): CanvasTexture {
  const ppm = Math.min(PX_PER_M, MAX_PX / size.width, MAX_PX / size.height);
  const width = Math.round(size.width * ppm);
  const { canvas, pen } = makeCanvas(width, Math.round(size.height * ppm));
  pen.textAlign = align;
  const x = align === "center" ? width / 2 : 0;
  let y = 0;
  for (const line of lines) {
    const family = line.font === "display" ? DISPLAY_FONT : BODY_FONT;
    const px = Math.round(line.size * ppm);
    const font = (s: number) => `${line.weight} ${s}px ${family}`;
    pen.fillStyle = theme[line.color];
    y += line.gap * ppm;
    if (line.font === "display") {
      const fitted = fitInto(pen, line.text, { width, maxLines: 1 }, { max: px, min: Math.round(px * 0.5) }, font);
      y += fitted.size;
      pen.fillText(fitted.lines[0], x, y);
      continue;
    }
    pen.font = font(px);
    for (const wrapped of linesOf(pen, line.text, width)) {
      y += px * 1.35;
      pen.fillText(wrapped, x, y);
    }
  }
  return toTexture(canvas);
}

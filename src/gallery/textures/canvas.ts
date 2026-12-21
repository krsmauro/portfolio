import { CanvasTexture, SRGBColorSpace } from "three";
import { fitText, type Fitted } from "./fitText";
import { wrapText } from "./wrapText";

export type Pen = CanvasRenderingContext2D;

/** A canvas of the given size, and its 2D context. */
export function makeCanvas(width: number, height: number): { canvas: HTMLCanvasElement; pen: Pen } {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const pen = canvas.getContext("2d");
  if (!pen) throw new Error("This browser has no 2D canvas");
  pen.textBaseline = "alphabetic";
  return { canvas, pen };
}

/** Turns a finished drawing into a texture with the right colors. */
export function toTexture(canvas: HTMLCanvasElement): CanvasTexture {
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

/** Lines of text in the pen's current font, wrapped to maxWidth. */
export function linesOf(pen: Pen, text: string, maxWidth: number): string[] {
  return wrapText(text, maxWidth, (s) => pen.measureText(s).width);
}

/**
 * The largest size of a font that fits text in the box (see fitText), and sets
 * the pen to it. font builds the CSS font string for a size in pixels.
 */
export function fitInto(
  pen: Pen,
  text: string,
  box: { width: number; maxLines: number },
  sizes: { max: number; min: number },
  font: (size: number) => string,
): Fitted {
  const fitted = fitText(text, box, sizes, (s, size) => {
    pen.font = font(size);
    return pen.measureText(s).width;
  });
  pen.font = font(fitted.size);
  return fitted;
}

/** Draws lines from the top, at a fixed line height. Returns the y under the last line. */
export function drawLines(pen: Pen, lines: string[], x: number, top: number, lineHeight: number): number {
  lines.forEach((line, i) => pen.fillText(line, x, top + lineHeight * (i + 0.8)));
  return top + lineHeight * lines.length;
}

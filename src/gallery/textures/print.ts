import type { CanvasTexture } from "three";
import { BODY_FONT, DISPLAY_FONT } from "../fonts";
import type { Theme } from "../theme";
import { fitInto, makeCanvas, type Pen, toTexture } from "./canvas";
import { logoBox } from "./logoBox";

const WIDTH = 1024;
/** The mat around the picture, as a share of the print's width. */
const MAT = 0.14;
const MAT_COLOR = "#f4f1ea";
const PAPER_COLOR = "#fbfaf6";

type Window = { x: number; y: number; w: number; h: number };

/**
 * White mat board with a window cut in it, as framers do: a thin bright bevel
 * on the cut and a hairline shadow where the picture sits behind it.
 */
function drawMat(pen: Pen, width: number, height: number, ground: string): Window {
  const m = Math.round(width * MAT);
  const win = { x: m, y: m, w: width - m * 2, h: height - m * 2 };
  pen.fillStyle = MAT_COLOR;
  pen.fillRect(0, 0, width, height);
  pen.fillStyle = "#fffefb";
  pen.fillRect(win.x - 7, win.y - 7, win.w + 14, win.h + 14);
  pen.fillStyle = "rgba(0, 0, 0, 0.18)";
  pen.fillRect(win.x - 1, win.y - 1, win.w + 2, win.h + 2);
  pen.fillStyle = ground;
  pen.fillRect(win.x, win.y, win.w, win.h);
  return win;
}

/** canvas size for a print of this aspect (width / height). */
function sizeFor(aspect: number): { width: number; height: number } {
  return { width: WIDTH, height: Math.round(WIDTH / aspect) };
}

/** A company logo, matted and centered, as a framed print. image is the loaded logo file. */
export function logoPrintTexture(
  image: CanvasImageSource & { width: number; height: number },
  ground: "paper" | "ink",
  aspect: number,
  theme: Theme,
): CanvasTexture {
  const { width, height } = sizeFor(aspect);
  const { canvas, pen } = makeCanvas(width, height);
  const win = drawMat(pen, width, height, ground === "ink" ? theme.ink : PAPER_COLOR);
  const { w, h } = logoBox(image.width / image.height, win);
  pen.drawImage(image, win.x + (win.w - w) / 2, win.y + (win.h - h) / 2, w, h);
  return toTexture(canvas);
}

/**
 * A picture the work made, such as a printout, matted on paper and shown
 * whole. A picture on the same paper white shows no edge inside the window.
 */
export function picturePrintTexture(image: CanvasImageSource & { width: number; height: number }, aspect: number): CanvasTexture {
  const { width, height } = sizeFor(aspect);
  const { canvas, pen } = makeCanvas(width, height);
  const win = drawMat(pen, width, height, PAPER_COLOR);
  const scale = Math.min(win.w / image.width, win.h / image.height);
  const w = image.width * scale;
  const h = image.height * scale;
  pen.drawImage(image, win.x + (win.w - w) / 2, win.y + (win.h - h) / 2, w, h);
  return toTexture(canvas);
}

/** For work with no logo: the name set large in type, on an ochre ground. */
export function typePrintTexture(name: string, line: string, aspect: number, theme: Theme): CanvasTexture {
  const { width, height } = sizeFor(aspect);
  const { canvas, pen } = makeCanvas(width, height);
  const win = drawMat(pen, width, height, theme.ochre);
  const pad = win.w * 0.1;
  pen.fillStyle = theme.ink;
  const title = fitInto(pen, name, { width: win.w - pad * 2, maxLines: 1 }, { max: 150, min: 60 }, (s) => `800 ${s}px ${DISPLAY_FONT}`);
  pen.fillText(title.lines[0], win.x + pad, win.y + win.h * 0.55);
  fitInto(pen, line, { width: win.w - pad * 2, maxLines: 1 }, { max: 44, min: 20 }, (s) => `400 ${s}px ${BODY_FONT}`);
  pen.fillText(line, win.x + pad, win.y + win.h * 0.55 + 70);
  return toTexture(canvas);
}

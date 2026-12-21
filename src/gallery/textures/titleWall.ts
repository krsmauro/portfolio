import type { CanvasTexture } from "three";
import { BODY_FONT, DISPLAY_FONT } from "../fonts";
import type { Theme } from "../theme";
import { makeCanvas, toTexture } from "./canvas";

/** The wall text above the paintings, in meters. */
export const TITLE_SIZE = { width: 7, height: 1.4 } as const;

const WIDTH = 2400;
const HEIGHT = 480;

/** The exhibition title, painted straight on the wall: name, then where things are. */
export function titleWallTexture(theme: Theme): CanvasTexture {
  const { canvas, pen } = makeCanvas(WIDTH, HEIGHT);
  pen.textAlign = "center";
  pen.fillStyle = theme.ink;
  pen.font = `800 230px ${DISPLAY_FONT}`;
  pen.fillText("Mauro Kraus", WIDTH / 2, 250);

  pen.fillStyle = theme["ink-soft"];
  pen.font = `400 70px ${BODY_FONT}`;
  pen.fillText("Paintings on this wall. Software on the side walls.", WIDTH / 2, 410);
  return toTexture(canvas);
}

import { CanvasTexture, NoColorSpace } from "three";
import { wallShade } from "../logic/shade";
import { makeCanvas } from "./canvas";

const PX_PER_M = 24;

/**
 * A grey map of wallShade for a wall of this size, to use as its aoMap: the
 * corners and edges get less of the room's soft light. Linear, not sRGB.
 */
export function shadeMapTexture(length: number, height: number, corners = true): CanvasTexture {
  const w = Math.max(2, Math.round(length * PX_PER_M));
  const h = Math.max(2, Math.round(height * PX_PER_M));
  const { canvas, pen } = makeCanvas(w, h);
  const image = pen.createImageData(w, h);
  for (let row = 0; row < h; row += 1) {
    // Canvas rows run top down; the wall's y runs up from the floor.
    const y = ((h - 1 - row) / (h - 1)) * height;
    for (let col = 0; col < w; col += 1) {
      const value = Math.round(255 * wallShade((col / (w - 1)) * length, y, length, height, corners));
      const i = (row * w + col) * 4;
      image.data[i] = value;
      image.data[i + 1] = value;
      image.data[i + 2] = value;
      image.data[i + 3] = 255;
    }
  }
  pen.putImageData(image, 0, 0);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = NoColorSpace;
  return texture;
}

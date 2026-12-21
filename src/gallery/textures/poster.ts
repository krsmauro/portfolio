import type { CanvasTexture } from "three";
import type { Project } from "../../content/types";
import { BODY_FONT, DISPLAY_FONT } from "../fonts";
import type { Theme } from "../theme";
import { drawLines, linesOf, makeCanvas, toTexture } from "./canvas";

const WIDTH = 1024;
const HEIGHT = 1365;
const PAD = 84;
const TEXT_WIDTH = WIDTH - PAD * 2;

/** The largest title size, from 150px down, that fits in four lines. */
function fitTitle(pen: CanvasRenderingContext2D, title: string): { lines: string[]; size: number } {
  for (let size = 150; size > 60; size -= 10) {
    pen.font = `800 ${size}px ${DISPLAY_FONT}`;
    const lines = linesOf(pen, title, TEXT_WIDTH);
    if (lines.length <= 4) return { lines, size };
  }
  pen.font = `800 60px ${DISPLAY_FONT}`;
  return { lines: linesOf(pen, title, TEXT_WIDTH), size: 60 };
}

/**
 * A project shown as a type poster: its number, its title very large, and at
 * the bottom its role and stack. The ground is one of the painting colors.
 */
export function posterTexture(project: Project, number: number, theme: Theme): CanvasTexture {
  const { canvas, pen } = makeCanvas(WIDTH, HEIGHT);
  pen.fillStyle = theme[project.tone];
  pen.fillRect(0, 0, WIDTH, HEIGHT);
  pen.fillStyle = project.tone === "ochre" ? theme.ink : theme.plaster;

  pen.font = `300 64px ${DISPLAY_FONT}`;
  pen.fillText(String(number).padStart(2, "0"), PAD, PAD + 50);

  const title = fitTitle(pen, project.title);
  drawLines(pen, title.lines, PAD, 300, title.size * 0.95);

  pen.font = `600 30px ${DISPLAY_FONT}`;
  const stack = linesOf(pen, project.stack.join(" · "), TEXT_WIDTH).slice(0, 3);
  const stackTop = HEIGHT - PAD - stack.length * 40;
  drawLines(pen, stack, PAD, stackTop, 40);

  pen.font = `400 36px ${BODY_FONT}`;
  const role = linesOf(pen, project.role, TEXT_WIDTH).slice(0, 2);
  drawLines(pen, role, PAD, stackTop - 40 - role.length * 46, 46);

  return toTexture(canvas);
}

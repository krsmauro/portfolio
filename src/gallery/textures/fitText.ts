import { wrapText } from "./wrapText";

export type Fitted = { size: number; lines: string[] };

/** Width of a string at a font size, in pixels: a canvas's measureText in the app, a fake in tests. */
export type Measure = (text: string, size: number) => number;

/**
 * The largest font size, from max down to min, at which the text wraps into
 * at most maxLines lines that all fit the width. If even min is too big (one
 * very long word), the size shrinks further until the widest line fits:
 * text is never cut off.
 */
export function fitText(
  text: string,
  box: { width: number; maxLines: number },
  sizes: { max: number; min: number },
  measure: Measure,
): Fitted {
  const widest = (lines: string[], size: number) => Math.max(0, ...lines.map((line) => measure(line, size)));
  for (let size = sizes.max; size >= sizes.min; size -= 1) {
    const lines = wrapText(text, box.width, (s) => measure(s, size));
    if (lines.length <= box.maxLines && widest(lines, size) <= box.width) return { size, lines };
  }
  const lines = wrapText(text, box.width, (s) => measure(s, sizes.min));
  const scale = Math.min(1, box.width / widest(lines, sizes.min));
  return { size: Math.floor(sizes.min * scale), lines };
}

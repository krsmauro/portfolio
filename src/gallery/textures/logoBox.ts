/** The share of the mat window a logo covers, whatever its shape. */
const AREA = 0.3;
/** But never wider or taller than these shares of the window. */
const MAX_WIDTH = 0.8;
const MAX_HEIGHT = 0.55;

/**
 * The size to draw a logo of this aspect (width / height) in a mat window.
 * Logos get about the same area, so a square mark and a long wordmark carry
 * the same weight, within the window's margins.
 */
export function logoBox(aspect: number, window: { w: number; h: number }): { w: number; h: number } {
  const w = Math.sqrt(window.w * window.h * AREA * aspect);
  const h = w / aspect;
  const fit = Math.min(1, (window.w * MAX_WIDTH) / w, (window.h * MAX_HEIGHT) / h);
  return { w: w * fit, h: h * fit };
}

/**
 * Every animation's timing, in seconds, in one place. UI moves stay short, so
 * a visitor clicking fast never waits for one; the camera's opening sweep is
 * the one long move, and any key, click or tap skips it.
 */
export const MOTION = {
  /** The loading screen: the M draws itself, fills, and the curtain lifts off the room. */
  loading: { draw: 1.2, fill: 0.35, count: 0.4, lift: 0.7 },
  /** The camera's turn round the room once it's ready. */
  sweep: { duration: 3.6, settleFrom: 0.72 },
  /** Name card, then the buttons, then the walking hint. */
  hud: { delay: 0.25, item: 0.45, stagger: 0.09, char: 0.018 },
  /** A panel slides in, then its title, meta line, text and screenshots. */
  panel: { slide: 0.42, item: 0.32, stagger: 0.05, word: 0.04, close: 0.2 },
  /** The Works menu's items, in and back out in reverse. */
  menu: { item: 0.2, stagger: 0.022, close: 0.14 },
  /** A work under the pointer or in focus: its light brightens and it eases out from the wall. */
  hover: { duration: 0.35, glow: 1.45, lift: 0.025 },
  /** The ink wipe between the gallery and the list: in, swap, out. */
  wipe: { half: 0.3 },
  /** The list's entries rise in as they scroll into view. */
  list: { item: 0.6, rise: 24, stagger: 0.07 },
} as const;

export type Staggered = { item: number; stagger: number };

/** How long a staggered move over count elements lasts, from its first start to its last end. */
export function staggerLength(step: Staggered, count: number): number {
  return step.item + step.stagger * Math.max(0, count - 1);
}

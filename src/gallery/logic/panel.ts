import type { View } from "./focus";

/**
 * The size of the panel that opens over the gallery. The panel's CSS and the
 * camera both read these, so the painting always lands in the free space.
 */
export const PANEL = {
  /** At this width and up, the panel is a column on the right. */
  sideBreakpoint: 900,
  sideWidth: 440,
  /** Below the breakpoint, it's a sheet that covers this share of the height. */
  bottomFraction: 0.58,
} as const;

/** What the camera must leave free for a screen of this size. */
export function viewFor(width: number, height: number, fovDeg: number): View {
  const aspect = width / height;
  if (width >= PANEL.sideBreakpoint) {
    return { fovDeg, aspect, panelSide: "right", panelFraction: PANEL.sideWidth / width };
  }
  return { fovDeg, aspect, panelSide: "bottom", panelFraction: PANEL.bottomFraction };
}

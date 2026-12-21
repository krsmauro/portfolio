import type { Piece, Pose, Vec2 } from "./types";

const MARGIN = 1.3;
const MIN_DISTANCE = 1.2;

/** What the camera must leave room for: the panel that covers part of the screen. */
export type View = {
  fovDeg: number;
  aspect: number;
  panelSide: "right" | "bottom";
  /** The share of the screen that the panel covers, from 0 to 1. */
  panelFraction: number;
};

/** The direction a piece faces, into the room. */
export function normalOf(rotationY: number): Vec2 {
  return { x: Math.sin(rotationY), z: Math.cos(rotationY) };
}

/**
 * A camera in front of the piece, far enough to show all of it in the part
 * of the screen that the panel leaves free, and shifted so it sits there.
 */
export function focusPose(piece: Piece, view: View): Pose {
  const halfV = (view.fovDeg * Math.PI) / 360;
  const tanV = Math.tan(halfV);
  const tanH = tanV * view.aspect;
  const freeWidth = view.panelSide === "right" ? 1 - view.panelFraction : 1;
  const freeHeight = view.panelSide === "bottom" ? 1 - view.panelFraction : 1;

  const fitHeight = (piece.height * MARGIN) / (2 * tanV * freeHeight);
  const fitWidth = (piece.width * MARGIN) / (2 * tanH * freeWidth);
  const distance = Math.max(fitHeight, fitWidth, MIN_DISTANCE);

  // Move the camera toward the panel's side, so the piece shows in the free part.
  const shiftRight = view.panelSide === "right" ? view.panelFraction * distance * tanH : 0;
  const shiftDown = view.panelSide === "bottom" ? view.panelFraction * distance * tanV : 0;

  const n = normalOf(piece.rotationY);
  const right = { x: n.z, z: -n.x };
  const [cx, cy, cz] = piece.center;
  const tx = cx + right.x * shiftRight;
  const tz = cz + right.z * shiftRight;
  const ty = cy - shiftDown;
  return {
    eye: [tx + n.x * distance, Math.max(0.3, ty), tz + n.z * distance],
    target: [tx, ty, tz],
  };
}

import { ROOM } from "./room";
import type { Vec3 } from "./types";

/** A point on the round wall at this angle (see ROOM), at height y, moved in from the wall by inset. */
export function onWall(angle: number, y: number, inset = 0): Vec3 {
  const r = ROOM.radius - inset;
  return [r * Math.sin(angle), y, r * Math.cos(angle)];
}

/** The rotation around y that turns a work hung at this angle to face the middle of the room. */
export function facingCenter(angle: number): number {
  const turned = angle + Math.PI;
  return turned > Math.PI ? turned - Math.PI * 2 : turned;
}

/**
 * How far the curved wall stands in front of a flat panel that touches it, at
 * distance x along the panel from where they touch. A flat frame hangs out by
 * this much at its middle, so that its edges meet the wall.
 */
export function wallGap(x: number): number {
  const r = ROOM.radius;
  return r - Math.sqrt(r * r - Math.min(x * x, r * r));
}

/**
 * Where a label labelWidth wide hangs to the right of a flat work, gap meters
 * from its edge: in the work's own space, flat on the curved wall and turned
 * to face the middle of the room.
 */
export function besideOnWall(width: number, gap: number, labelWidth: number): { x: number; z: number; rotationY: number } {
  const along = (width / 2 + gap + labelWidth / 2) / ROOM.radius;
  // In the work's space the middle of the room is straight out from its back.
  const middle = ROOM.radius - wallGap(width / 2);
  const r = ROOM.radius - wallGap(labelWidth / 2);
  return { x: r * Math.sin(along), z: middle - r * Math.cos(along), rotationY: -along };
}

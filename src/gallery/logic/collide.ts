import type { Box, Vec2, World } from "./types";

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/** Moves a circle of radius r out of a box, the shortest way. */
function pushOutOfBox(p: Vec2, r: number, b: Box): Vec2 {
  const closestX = clamp(p.x, b.x - b.halfX, b.x + b.halfX);
  const closestZ = clamp(p.z, b.z - b.halfZ, b.z + b.halfZ);
  const dx = p.x - closestX;
  const dz = p.z - closestZ;
  const distanceSq = dx * dx + dz * dz;
  if (distanceSq >= r * r) return p;
  if (distanceSq > 1e-12) {
    const d = Math.sqrt(distanceSq);
    return { x: closestX + (dx / d) * r, z: closestZ + (dz / d) * r };
  }
  // The center is inside the box: leave by the nearest side.
  const toLeft = p.x - (b.x - b.halfX);
  const toRight = b.x + b.halfX - p.x;
  const toBack = p.z - (b.z - b.halfZ);
  const toFront = b.z + b.halfZ - p.z;
  const nearest = Math.min(toLeft, toRight, toBack, toFront);
  if (nearest === toLeft) return { x: b.x - b.halfX - r, z: p.z };
  if (nearest === toRight) return { x: b.x + b.halfX + r, z: p.z };
  if (nearest === toBack) return { x: p.x, z: b.z - b.halfZ - r };
  return { x: p.x, z: b.z + b.halfZ + r };
}

/** The closest place to p where the figure fits: inside the walls, outside every box. */
export function collide(p: Vec2, world: World): Vec2 {
  const r = world.radius;
  let position: Vec2 = {
    x: clamp(p.x, -world.width / 2 + r, world.width / 2 - r),
    z: clamp(p.z, -world.depth / 2 + r, world.depth / 2 - r),
  };
  for (const box of world.boxes) position = pushOutOfBox(position, r, box);
  return position;
}

import type { Circle, Vec2, World } from "./types";

/** p, or the nearest point to it no farther than max from the middle of the room. */
function inside(p: Vec2, max: number): Vec2 {
  const d = Math.hypot(p.x, p.z);
  return d <= max ? p : { x: (p.x / d) * max, z: (p.z / d) * max };
}

/** p, or the nearest point to it at least min from the obstacle's center. */
function outside(p: Vec2, min: number, c: Circle): Vec2 {
  const dx = p.x - c.x;
  const dz = p.z - c.z;
  const d = Math.hypot(dx, dz);
  if (d >= min) return p;
  // Exactly on the center: any way out will do; toward the door is as good as any.
  if (d < 1e-9) return { x: c.x, z: c.z + min };
  return { x: c.x + (dx / d) * min, z: c.z + (dz / d) * min };
}

/** The closest place to p where the figure fits: inside the round wall, clear of every obstacle. */
export function collide(p: Vec2, world: World): Vec2 {
  const r = world.radius;
  let position = inside(p, world.roomRadius - r);
  // Obstacles stand well inside the room, so stepping off one never crosses the wall.
  for (const obstacle of world.obstacles) position = outside(position, obstacle.radius + r, obstacle);
  return position;
}

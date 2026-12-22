/** How far a darkening reaches from an edge, in meters, and how dark it gets right at the edge (0 to 1). */
type Falloff = { reach: number; depth: number };

const FLOOR: Falloff = { reach: 0.5, depth: 0.42 };
const CEILING: Falloff = { reach: 0.6, depth: 0.32 };
const CORNER: Falloff = { reach: 0.7, depth: 0.36 };

function edge(distance: number, f: Falloff): number {
  const t = Math.min(1, Math.max(0, distance / f.reach));
  return 1 - f.depth * (1 - t) * (1 - t);
}

/**
 * Ambient light that reaches a point of a wall, from 0 (none) to 1 (all).
 * Light reaches less into the corners and along the floor and the ceiling,
 * which is most of what makes a rendered room look real. x runs along the
 * wall from one corner, y up from the floor, both in meters. A round wall has
 * no corners: pass corners false.
 */
export function wallShade(x: number, y: number, length: number, height: number, corners = true): number {
  const along = corners ? edge(x, CORNER) * edge(length - x, CORNER) : 1;
  return edge(y, FLOOR) * edge(height - y, CEILING) * along;
}

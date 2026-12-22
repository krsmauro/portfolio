import type { Circle, Walker, World } from "./types";

/**
 * The one room, in meters: a rotunda centered on the origin. Angles around
 * it are measured as Three.js does around y: 0 is the door (south, +z) and
 * π/2 is east (+x). The title wall faces the door, at π.
 */
export const ROOM = { radius: 6.5, height: 4.2 } as const;

/** The round skylight in the middle of the ceiling, and how deep its well is. */
export const OCULUS = { radius: 1.6, well: 0.35 } as const;

/** The ring of lighting track under the ceiling. */
export const TRACK = { radius: ROOM.radius - 1.6, drop: 0.02 } as const;

/** The doorway, centered on angle 0. */
export const DOOR = { width: 1.8, height: 2.7 } as const;

/** A round bench in the middle of the room. */
export const BENCH: Circle & { height: number } = { x: 0, z: 0, radius: 0.85, height: 0.44 };

export const WORLD: World = {
  roomRadius: ROOM.radius,
  radius: 0.32,
  obstacles: [BENCH],
};

/** Just inside the door, facing the title wall, with room for the camera behind. */
export function startingWalker(): Walker {
  // Far enough from the door for the camera to fit behind the figure.
  return { position: { x: 0, z: ROOM.radius - 3.9 }, heading: 0, target: null, speed: 0 };
}

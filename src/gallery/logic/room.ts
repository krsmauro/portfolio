import type { Box, Walker, World } from "./types";

/**
 * The one room, in meters. x runs from -7 (west, paintings) to 7 (east, work
 * history), z from -9 (north, the featured installation) to 9 (south, the door).
 */
export const ROOM = { width: 14, depth: 18, height: 4.2 } as const;

/** The frosted daylight panel in the middle of the ceiling, and how deep its well is. */
export const LAYLIGHT = { width: 4, depth: 10, z: -0.5, well: 0.25 } as const;

/** Lighting tracks under the ceiling: along the east and west walls, and across the north wall. */
export const TRACKS = { sideX: ROOM.width / 2 - 1.5, northZ: -ROOM.depth / 2 + 1.8, drop: 0.02 } as const;

/** The doorway in the middle of the south wall. */
export const DOOR = { width: 1.8, height: 2.7 } as const;

/** A gallery bench facing the paintings, with its long side along z. */
export const BENCH: Box & { height: number } = { x: -3.9, z: -0.4, halfX: 0.24, halfZ: 0.95, height: 0.44 };

export const WORLD: World = {
  width: ROOM.width,
  depth: ROOM.depth,
  radius: 0.32,
  boxes: [BENCH],
};

/** Just inside the door, facing the far wall, with room for the camera behind. */
export function startingWalker(): Walker {
  return { position: { x: 0, z: 6.4 }, heading: 0, target: null, speed: 0 };
}

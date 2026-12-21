import type { Box, Walker, World } from "./types";

/** The one room, in meters. x runs from -6 to 6, z from -8 to 8. */
export const ROOM = { width: 12, depth: 16, height: 4 } as const;

/** A museum bench in the middle of the room. */
export const BENCH: Box & { height: number } = { x: 0, z: -0.5, halfX: 1.2, halfZ: 0.3, height: 0.45 };

export const WORLD: World = {
  width: ROOM.width,
  depth: ROOM.depth,
  radius: 0.35,
  boxes: [BENCH],
};

/** Near the entrance, facing the paintings, with room for the camera behind. */
export function startingWalker(): Walker {
  return { position: { x: 0, z: 4.3 }, heading: 0, target: null, speed: 0 };
}

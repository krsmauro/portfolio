/** A point on the floor. y is up in Three.js, so the floor is x and z. */
export type Vec2 = { x: number; z: number };

export type Vec3 = [number, number, number];

/** A round obstacle on the floor, such as the bench in the middle of the room. */
export type Circle = { x: number; z: number; radius: number };

/** Everything that limits where the figure can stand: the round wall and what stands inside it. */
export type World = {
  roomRadius: number;
  /** The figure's own radius. */
  radius: number;
  obstacles: Circle[];
};

export type Walker = {
  position: Vec2;
  /** Radians. 0 faces -z (the title wall, seen from the door); positive turns left. */
  heading: number;
  /** Where a click or tap sent the figure, or null. */
  target: Vec2 | null;
  /** Meters per second this frame along the heading: negative when backing up. Drives the gait. */
  speed: number;
};

/** -1, 0 or 1 on each axis, from the keyboard. */
export type Input = { forward: number; turn: number };

/** Where the camera stands and what it looks at. */
export type Pose = { eye: Vec3; target: Vec3 };

/** A job's framed logo, a painting, a job shown as a looping video, a project's framed print, or the about text. */
export type PieceKind = "job" | "painting" | "screen" | "project" | "about";

/** A work placed on a wall. width and height are what the camera frames. */
export type Piece = {
  id: string;
  kind: PieceKind;
  /** Position within its kind, from 0. */
  index: number;
  center: Vec3;
  /** Rotation around y; the front of the frame faces into the room. */
  rotationY: number;
  width: number;
  height: number;
};

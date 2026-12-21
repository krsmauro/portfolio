import { forwardOf, headingTo, turnToward } from "./angles";
import { collide } from "./collide";
import type { Input, Vec2, Walker, World } from "./types";

/** A brisk walk, in meters per second. The gait's stride is tuned to it. */
export const WALK_SPEED = 1.8;
export const TURN_SPEED = 2.4;
const BACKWARD_FACTOR = 0.6;
const ARRIVED = 0.08;

/** Keyboard: W and S move along the heading, A and D turn. */
function steer(w: Walker, input: Input, dt: number, world: World): Walker {
  const heading = w.heading + input.turn * TURN_SPEED * dt;
  const speed = input.forward * WALK_SPEED * (input.forward < 0 ? BACKWARD_FACTOR : 1);
  const f = forwardOf(heading);
  const moved = { x: w.position.x + f.x * speed * dt, z: w.position.z + f.z * speed * dt };
  const position = collide(moved, world);
  // The speed actually made along the heading: negative backward, zero against a wall.
  const made = ((position.x - w.position.x) * f.x + (position.z - w.position.z) * f.z) / dt;
  return { position, heading, target: null, speed: made };
}

/** Click or tap: walk straight to the target, turning to face it. */
function walkToTarget(w: Walker, target: Vec2, dt: number, world: World): Walker {
  const dx = target.x - w.position.x;
  const dz = target.z - w.position.z;
  const distance = Math.hypot(dx, dz);
  if (distance < ARRIVED) return { ...w, target: null, speed: 0 };

  const stride = Math.min(distance, WALK_SPEED * dt);
  const moved = { x: w.position.x + (dx / distance) * stride, z: w.position.z + (dz / distance) * stride };
  const position = collide(moved, world);
  const heading = turnToward(w.heading, headingTo(w.position, target), TURN_SPEED * 2 * dt);
  // Blocked, for example by the bench: give up instead of pushing forever.
  const progressed = Math.hypot(position.x - w.position.x, position.z - w.position.z) > stride * 0.2;
  return { position, heading, target: progressed ? target : null, speed: progressed ? WALK_SPEED : 0 };
}

/** One frame of movement. Keys win over a click target and cancel it. */
export function stepWalker(w: Walker, input: Input, dt: number, world: World): Walker {
  if (input.forward !== 0 || input.turn !== 0) return steer(w, input, dt, world);
  if (w.target) return walkToTarget(w, w.target, dt, world);
  return w.speed === 0 ? w : { ...w, speed: 0 };
}

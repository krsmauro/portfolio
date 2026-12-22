import { describe, expect, it } from "vitest";
import { collide } from "./collide";
import type { Walker, World } from "./types";
import { stepWalker, TURN_SPEED, WALK_SPEED } from "./walk";

const world: World = { roomRadius: 8, radius: 0.35, obstacles: [{ x: 0, z: 0, radius: 0.3 }] };
const still = { forward: 0, turn: 0 };

function walker(overrides: Partial<Walker> = {}): Walker {
  return { position: { x: 0, z: 5 }, heading: 0, target: null, speed: 0, ...overrides };
}

function run(w: Walker, frames: number, input = still): Walker {
  let current = w;
  for (let i = 0; i < frames; i += 1) current = stepWalker(current, input, 1 / 60, world);
  return current;
}

describe("stepWalker", () => {
  it("walks toward the paintings (-z) when moving forward at heading 0", () => {
    const next = stepWalker(walker(), { forward: 1, turn: 0 }, 0.5, world);
    expect(next.position.x).toBeCloseTo(0);
    expect(next.position.z).toBeCloseTo(5 - WALK_SPEED * 0.5);
    expect(next.speed).toBeCloseTo(WALK_SPEED);
  });

  it("walks backward more slowly than forward", () => {
    const next = stepWalker(walker(), { forward: -1, turn: 0 }, 0.5, world);
    expect(next.position.z - 5).toBeGreaterThan(0);
    expect(next.position.z - 5).toBeLessThan(WALK_SPEED * 0.5);
    expect(next.speed).toBeLessThan(0);
  });

  it("reports no speed while pushing against a wall, so the legs stop", () => {
    const end = run(walker({ position: { x: 0, z: -7.6 } }), 3, { forward: 1, turn: 0 });
    expect(end.speed).toBeCloseTo(0);
  });

  it("turns left with a positive turn", () => {
    const next = stepWalker(walker(), { forward: 0, turn: 1 }, 0.5, world);
    expect(next.heading).toBeCloseTo(TURN_SPEED * 0.5);
    expect(next.position).toEqual({ x: 0, z: 5 });
  });

  it("cancels a click target when a key is pressed", () => {
    const next = stepWalker(walker({ target: { x: 3, z: 3 } }), { forward: 1, turn: 0 }, 0.1, world);
    expect(next.target).toBeNull();
  });

  it("reaches a clicked point, then stops and clears the target", () => {
    const end = run(walker({ target: { x: 3, z: 3 } }), 240);
    expect(Math.hypot(end.position.x - 3, end.position.z - 3)).toBeLessThan(0.08);
    expect(end.target).toBeNull();
    expect(end.speed).toBe(0);
  });

  it("gives up on a target it can't reach instead of pushing forever", () => {
    const end = run(walker({ position: { x: 0, z: 1 }, target: { x: 0, z: -1 } }), 300);
    expect(end.target).toBeNull();
    expect(collide(end.position, world)).toEqual(end.position);
  });

  it("never leaves the room, however long it walks into the wall", () => {
    const end = run(walker({ position: { x: 3, z: 5 } }), 600, { forward: 1, turn: 0 });
    expect(Math.hypot(end.position.x, end.position.z)).toBeCloseTo(8 - 0.35);
  });

  it("stops at the bench when it walks straight into it", () => {
    const end = run(walker(), 600, { forward: 1, turn: 0 });
    expect(end.position.z).toBeCloseTo(0.3 + 0.35);
  });

  it("returns the same walker when nothing moves", () => {
    const w = walker();
    expect(stepWalker(w, still, 0.1, world)).toBe(w);
  });
});

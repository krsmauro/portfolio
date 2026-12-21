import { describe, expect, it } from "vitest";
import { normalOf } from "./focus";
import { layoutPieces } from "./layout";
import { ROOM } from "./room";

const projects = ["a", "b", "c", "d"];
const paintings = ["p1", "p2", "p3", "p4"];
const pieces = layoutPieces(projects, paintings);

describe("layoutPieces", () => {
  it("places every work once, paintings first, in the given order", () => {
    expect(pieces.map((p) => p.id)).toEqual([...paintings, ...projects]);
  });

  it("hangs the paintings on the north wall, facing the room", () => {
    for (const p of pieces.filter((piece) => piece.kind === "painting")) {
      expect(p.center[2]).toBeCloseTo(-ROOM.depth / 2, 1);
      expect(normalOf(p.rotationY).z).toBeCloseTo(1);
    }
  });

  it("splits the projects between the east and west walls, facing the room", () => {
    const sides = pieces.filter((p) => p.kind === "project").map((p) => Math.sign(p.center[0]));
    expect(sides).toEqual([1, 1, -1, -1]);
    for (const p of pieces.filter((piece) => piece.kind === "project")) {
      expect(normalOf(p.rotationY).x).toBeCloseTo(-Math.sign(p.center[0]));
    }
  });

  it("keeps every frame inside its wall and between floor and ceiling", () => {
    for (const p of pieces) {
      const along = p.kind === "painting" ? Math.abs(p.center[0]) : Math.abs(p.center[2]);
      const wallHalf = p.kind === "painting" ? ROOM.width / 2 : ROOM.depth / 2;
      expect(along + p.width / 2).toBeLessThan(wallHalf);
      expect(p.center[1] - p.height / 2).toBeGreaterThan(0);
      expect(p.center[1] + p.height / 2).toBeLessThan(ROOM.height);
    }
  });

  it("leaves a gap of at least half a meter between frames on the same wall", () => {
    const xs = pieces.filter((p) => p.kind === "painting").map((p) => p.center[0]);
    for (let i = 1; i < xs.length; i += 1) expect(xs[i] - xs[i - 1] - 0.9).toBeGreaterThan(0.5);
  });

  it("places a single painting in the middle of the wall", () => {
    expect(layoutPieces([], ["only"])[0].center[0]).toBe(0);
  });
});

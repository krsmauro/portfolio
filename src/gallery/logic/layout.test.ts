import { describe, expect, it } from "vitest";
import { normalOf } from "./focus";
import { HANG, layoutPieces } from "./layout";
import { ROOM } from "./room";
import type { Piece } from "./types";

const hanging = {
  paintings: ["p1", "p2", "p3", "p4"],
  jobs: ["oldest", "j2", "j3", "j4", "newest"],
  featured: "featured",
  about: "about",
};
const pieces = layoutPieces(hanging);
const ofKind = (kind: Piece["kind"]) => pieces.filter((p) => p.kind === kind);

describe("layoutPieces", () => {
  it("places every work exactly once", () => {
    const ids = pieces.map((p) => p.id).sort();
    expect(ids).toEqual(["about", "featured", "j2", "j3", "j4", "newest", "oldest", "p1", "p2", "p3", "p4"]);
  });

  it("hangs the paintings on the west wall, facing into the room", () => {
    for (const p of ofKind("painting")) {
      expect(p.center[0]).toBeCloseTo(-ROOM.width / 2);
      expect(normalOf(p.rotationY).x).toBeCloseTo(1);
    }
  });

  it("hangs the jobs on the east wall, oldest by the entrance, moving toward the far wall", () => {
    const jobs = ofKind("job");
    expect(jobs.map((p) => p.id)).toEqual(hanging.jobs);
    for (const p of jobs) expect(normalOf(p.rotationY).x).toBeCloseTo(-1);
    for (let i = 1; i < jobs.length; i += 1) expect(jobs[i].center[2]).toBeLessThan(jobs[i - 1].center[2]);
  });

  it("puts the featured work in the middle of the far wall, facing the door", () => {
    const [featured] = ofKind("featured");
    expect(featured.center[0]).toBe(0);
    expect(featured.center[2]).toBeCloseTo(-ROOM.depth / 2);
    expect(normalOf(featured.rotationY).z).toBeCloseTo(1);
  });

  it("puts the about panel by the entrance, before the first job", () => {
    const [about] = ofKind("about");
    expect(about.center[2]).toBeGreaterThan(ofKind("job")[0].center[2]);
  });

  it("keeps every work inside its wall and between floor and ceiling", () => {
    for (const p of pieces) {
      const along = p.kind === "featured" ? Math.abs(p.center[0]) : Math.abs(p.center[2]);
      const wallHalf = p.kind === "featured" ? ROOM.width / 2 : ROOM.depth / 2;
      expect(along + p.width / 2).toBeLessThan(wallHalf - 0.5);
      expect(p.center[1] - p.height / 2).toBeGreaterThan(0.5);
      expect(p.center[1] + p.height / 2).toBeLessThan(ROOM.height - 1);
    }
  });

  it("leaves room for a wall label beside each work on the same wall", () => {
    for (const kind of ["painting", "job"] as const) {
      const zs = ofKind(kind).map((p) => p.center[2]);
      for (let i = 1; i < zs.length; i += 1) expect(zs[i - 1] - zs[i] - HANG[kind].width).toBeGreaterThan(1.2);
    }
  });

  it("hangs a single painting in the middle of its row", () => {
    const single = layoutPieces({ ...hanging, paintings: ["only"] }).find((p) => p.id === "only");
    expect(single?.center[2]).toBeCloseTo(-0.4);
  });
});

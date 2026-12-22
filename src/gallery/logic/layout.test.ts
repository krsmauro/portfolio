import { describe, expect, it } from "vitest";
import { normalOf } from "./focus";
import { ARC, layoutPieces } from "./layout";
import { wallGap } from "./ring";
import { DOOR, ROOM } from "./room";
import type { Piece } from "./types";

const hanging = {
  paintings: ["p1", "p2", "p3", "p4"],
  jobs: ["oldest", "j2", "j3", "j4", "newest"],
  screen: "newest",
  project: "side",
  about: "about",
};
const pieces = layoutPieces(hanging);
const angleOf = (p: Piece) => Math.atan2(p.center[0], p.center[2]);
const distanceOf = (p: Piece) => Math.hypot(p.center[0], p.center[2]);
const ofKind = (kinds: Piece["kind"][]) => pieces.filter((p) => kinds.includes(p.kind));

describe("layoutPieces", () => {
  it("places every work exactly once", () => {
    const ids = pieces.map((p) => p.id).sort();
    expect(ids).toEqual(["about", "j2", "j3", "j4", "newest", "oldest", "p1", "p2", "p3", "p4", "side"]);
  });

  it("hangs each flat work out from the curved wall just enough for its edges to touch it", () => {
    for (const p of pieces) {
      const inset = p.kind === "about" ? 0 : wallGap(p.width / 2);
      expect(distanceOf(p)).toBeCloseTo(ROOM.radius - inset);
    }
  });

  it("turns every work to face the middle of the room", () => {
    for (const p of pieces) {
      const n = normalOf(p.rotationY);
      expect(n.x).toBeCloseTo(-p.center[0] / distanceOf(p));
      expect(n.z).toBeCloseTo(-p.center[2] / distanceOf(p));
    }
  });

  it("hangs the jobs up the east side in time order, the newest as the screen nearest the title", () => {
    const jobs = ofKind(["job", "screen"]);
    expect(jobs.map((p) => p.id)).toEqual(hanging.jobs);
    for (const p of jobs) expect(p.center[0]).toBeGreaterThan(0);
    for (let i = 1; i < jobs.length; i += 1) expect(angleOf(jobs[i])).toBeGreaterThan(angleOf(jobs[i - 1]));
    expect(jobs.at(-1)?.kind).toBe("screen");
  });

  it("hangs the paintings up the west side", () => {
    for (const p of ofKind(["painting"])) expect(p.center[0]).toBeLessThan(0);
  });

  it("hangs the project past the paintings, across the room from the screen", () => {
    const [project] = ofKind(["project"]);
    const [screen] = ofKind(["screen"]);
    expect(project.center[0]).toBeLessThan(0);
    for (const p of ofKind(["painting"])) expect(Math.abs(angleOf(project))).toBeGreaterThan(Math.abs(angleOf(p)));
    expect(angleOf(project)).toBeCloseTo(-angleOf(screen));
  });

  it("leaves wall for a label between neighbors", () => {
    for (const row of [ofKind(["about", "job", "screen"]), ofKind(["painting", "project"])]) {
      for (let i = 1; i < row.length; i += 1) {
        const arc = Math.abs(angleOf(row[i]) - angleOf(row[i - 1])) * ROOM.radius;
        expect(arc - row[i].width / 2 - row[i - 1].width / 2).toBeGreaterThan(0.9);
      }
    }
  });

  it("keeps clear of the doorway and of the title wall", () => {
    const doorHalf = DOOR.width / 2 / ROOM.radius;
    for (const p of pieces) {
      const half = p.width / 2 / ROOM.radius;
      expect(Math.abs(angleOf(p)) - half).toBeGreaterThan(doorHalf + 0.15);
      expect(ARC.title - Math.abs(angleOf(p)) - half).toBeGreaterThan(0.4);
    }
  });

  it("hangs every work between floor and ceiling", () => {
    for (const p of pieces) {
      expect(p.center[1] - p.height / 2).toBeGreaterThan(0.5);
      expect(p.center[1] + p.height / 2).toBeLessThan(ROOM.height - 1);
    }
  });

  it("hangs a single painting in the middle of its arc", () => {
    const single = layoutPieces({ ...hanging, paintings: ["only"] }).find((p) => p.id === "only");
    expect(single && angleOf(single)).toBeCloseTo((ARC.paintings.from + ARC.paintings.to) / 2);
  });
});

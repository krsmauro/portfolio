import { describe, expect, it } from "vitest";
import { PANEL, viewFor } from "./panel";
import { standingSpot } from "./standingSpot";
import type { Piece } from "./types";

describe("viewFor", () => {
  it("uses a side panel on a wide screen, as a share of the width", () => {
    const view = viewFor(1440, 900, 50);
    expect(view.panelSide).toBe("right");
    expect(view.panelFraction).toBeCloseTo(PANEL.sideWidth / 1440);
    expect(view.aspect).toBeCloseTo(1.6);
  });

  it("uses a bottom sheet on a phone", () => {
    const view = viewFor(375, 812, 50);
    expect(view.panelSide).toBe("bottom");
    expect(view.panelFraction).toBe(PANEL.bottomFraction);
  });
});

describe("standingSpot", () => {
  it("stands in front of a piece on the east wall, inside the room", () => {
    const piece: Piece = {
      id: "x",
      kind: "project",
      index: 0,
      center: [5.97, 1.75, -3.5],
      rotationY: -Math.PI / 2,
      width: 1.35,
      height: 1.8,
    };
    const spot = standingSpot(piece);
    expect(spot.x).toBeCloseTo(5.97 - 1.6);
    expect(spot.z).toBeCloseTo(-3.5);
  });
});

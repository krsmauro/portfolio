import { describe, expect, it } from "vitest";
import { inputFromKeys } from "./keys";

describe("inputFromKeys", () => {
  it("asks for nothing when no key is held", () => {
    expect(inputFromKeys(new Set())).toEqual({ forward: 0, turn: 0 });
  });

  it("treats W and the up arrow as forward", () => {
    expect(inputFromKeys(new Set(["KeyW"])).forward).toBe(1);
    expect(inputFromKeys(new Set(["ArrowUp"])).forward).toBe(1);
  });

  it("cancels forward and backward held together", () => {
    expect(inputFromKeys(new Set(["KeyW", "ArrowDown"])).forward).toBe(0);
  });

  it("turns left with A and right with the right arrow", () => {
    expect(inputFromKeys(new Set(["KeyA"])).turn).toBe(1);
    expect(inputFromKeys(new Set(["ArrowRight"])).turn).toBe(-1);
  });

  it("ignores keys that don't move the figure", () => {
    expect(inputFromKeys(new Set(["Space", "KeyQ"]))).toEqual({ forward: 0, turn: 0 });
  });
});

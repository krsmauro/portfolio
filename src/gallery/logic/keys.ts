import type { Input } from "./types";

// KeyboardEvent.code names a key by its place, so WASD also works on AZERTY.
const FORWARD = ["KeyW", "ArrowUp"];
const BACKWARD = ["KeyS", "ArrowDown"];
const LEFT = ["KeyA", "ArrowLeft"];
const RIGHT = ["KeyD", "ArrowRight"];

export const MOVE_KEYS: ReadonlySet<string> = new Set([...FORWARD, ...BACKWARD, ...LEFT, ...RIGHT]);

function anyPressed(pressed: ReadonlySet<string>, keys: string[]): boolean {
  return keys.some((key) => pressed.has(key));
}

/** The movement that the keys held down ask for. Opposite keys cancel out. */
export function inputFromKeys(pressed: ReadonlySet<string>): Input {
  const forward = Number(anyPressed(pressed, FORWARD)) - Number(anyPressed(pressed, BACKWARD));
  const turn = Number(anyPressed(pressed, LEFT)) - Number(anyPressed(pressed, RIGHT));
  return { forward, turn };
}

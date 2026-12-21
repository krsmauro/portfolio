import { useFrame } from "@react-three/fiber";
import { useCallback, useEffect, useRef } from "react";
import { collide } from "./logic/collide";
import { inputFromKeys, MOVE_KEYS } from "./logic/keys";
import { startingWalker } from "./logic/room";
import type { Vec2, Walker, World } from "./logic/types";
import { stepWalker } from "./logic/walk";

// Runs before the figure and the camera read the walker in the same frame.
const BEFORE_OTHERS = -1;
const MAX_FRAME = 0.1;

/**
 * The figure's state, moved every frame by the keys held down or toward a
 * clicked point. Kept in a ref: it changes 60 times a second and draws no HTML.
 */
export function useWalker(world: World, isPaused: boolean) {
  const walker = useRef<Walker>(startingWalker());
  const pressed = useRef(new Set<string>());
  const paused = useRef(isPaused);

  useEffect(() => {
    paused.current = isPaused;
    if (isPaused) pressed.current.clear();
  }, [isPaused]);

  useEffect(() => {
    const keys = pressed.current;
    const onDown = (event: KeyboardEvent) => {
      if (paused.current || !MOVE_KEYS.has(event.code)) return;
      event.preventDefault();
      keys.add(event.code);
    };
    const onUp = (event: KeyboardEvent) => keys.delete(event.code);
    // A key released while the window was in the background never sends keyup.
    const onBlur = () => keys.clear();
    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);
    window.addEventListener("blur", onBlur);
    return () => {
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
      window.removeEventListener("blur", onBlur);
    };
  }, []);

  useFrame((_, delta) => {
    const input = inputFromKeys(pressed.current);
    walker.current = stepWalker(walker.current, input, Math.min(delta, MAX_FRAME), world);
  }, BEFORE_OTHERS);

  const walkTo = useCallback(
    (point: Vec2) => {
      walker.current = { ...walker.current, target: collide(point, world) };
    },
    [world],
  );

  /** Moves the figure at once, with no walk. */
  const placeAt = useCallback(
    (point: Vec2, heading: number) => {
      walker.current = { position: collide(point, world), heading, target: null, speed: 0 };
    },
    [world],
  );

  return { walker, walkTo, placeAt };
}

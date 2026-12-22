import { gsap } from "gsap";
import { type DependencyList, type RefObject, useLayoutEffect } from "react";
import { prefersReducedMotion } from "./motion";

/**
 * Runs GSAP setup scoped to an element. Everything it makes (tweens,
 * SplitText, ScrollTriggers) is undone when deps change or the element goes;
 * setup may return more cleanup. With reduced motion it doesn't run, so the
 * end state shows at once.
 */
export function useGsap(
  scope: RefObject<Element | null>,
  setup: (scope: Element) => void | (() => void),
  deps: DependencyList,
) {
  useLayoutEffect(() => {
    const element = scope.current;
    if (!element || prefersReducedMotion()) return;
    const context = gsap.context(() => setup(element), element);
    return () => context.revert();
    // The caller lists what setup depends on.
  }, deps);
}

const INPUTS = ["keydown", "pointerdown", "wheel", "touchstart"] as const;

/** Calls skip on the visitor's first key, click, tap or scroll. Returns a function that stops listening. */
export function onFirstInput(skip: () => void): () => void {
  const handle = () => {
    stop();
    skip();
  };
  const stop = () => {
    for (const type of INPUTS) window.removeEventListener(type, handle, true);
  };
  for (const type of INPUTS) window.addEventListener(type, handle, { capture: true, passive: true });
  return stop;
}

import { gsap } from "gsap";
import { useCallback, useEffect, useRef } from "react";
import { prefersReducedMotion } from "./lib/motion";
import { MOTION } from "./lib/motionConfig";

const { half } = MOTION.wipe;

/**
 * An ink wipe between the gallery and the list: it sweeps across, the views
 * swap behind it, and it sweeps off the other side. Attach ref to the wipe's
 * element. A second request finishes the first one at once.
 */
export function useViewWipe() {
  const ref = useRef<HTMLDivElement>(null);
  const running = useRef<gsap.core.Timeline | null>(null);
  useEffect(() => () => void running.current?.kill(), []);

  const wipe = useCallback((swap: () => void) => {
    running.current?.progress(1);
    const element = ref.current;
    if (!element || prefersReducedMotion()) {
      swap();
      return;
    }
    running.current = gsap
      .timeline({ defaults: { duration: half } })
      .set(element, { visibility: "visible", transformOrigin: "left center" })
      .fromTo(element, { scaleX: 0 }, { scaleX: 1, ease: "power3.in" })
      .call(swap)
      .set(element, { transformOrigin: "right center" })
      .to(element, { scaleX: 0, ease: "power3.out" })
      .set(element, { visibility: "hidden" });
  }, []);

  return { ref, wipe };
}

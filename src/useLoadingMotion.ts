import { gsap } from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { type RefObject, useLayoutEffect, useRef } from "react";
import { prefersReducedMotion } from "./lib/motion";
import { MOTION } from "./lib/motionConfig";

gsap.registerPlugin(DrawSVGPlugin);

export type LoadingParts = {
  root: RefObject<HTMLDivElement | null>;
  mark: RefObject<SVGPathElement | null>;
  number: RefObject<HTMLSpanElement | null>;
  bar: RefObject<HTMLSpanElement | null>;
};

/**
 * When the M started drawing. The gallery's own loading screen replaces the
 * first one once its code arrives; it carries on from here instead of restarting.
 */
let drawStartedAt: number | null = null;

const { draw, fill, count, lift } = MOTION.loading;

/** The loading screen's motion: the M draws itself, the count runs up, the curtain lifts. */
export function useLoadingMotion(parts: LoadingParts, percent: number | null, isLeaving: boolean, onGone?: () => void) {
  const shown = useRef({ value: 0 });

  useLayoutEffect(() => {
    const path = parts.mark.current;
    if (!path || prefersReducedMotion()) return;
    drawStartedAt ??= performance.now();
    const timeline = gsap
      .timeline()
      .fromTo(path, { drawSVG: "0%", fillOpacity: 0 }, { drawSVG: "100%", duration: draw, ease: "power2.inOut" })
      .to(path, { fillOpacity: 1, duration: fill, ease: "power1.out" });
    timeline.time((performance.now() - drawStartedAt) / 1000);
    return () => {
      timeline.kill();
    };
  }, [parts.mark]);

  useLayoutEffect(() => {
    const number = parts.number.current;
    const bar = parts.bar.current;
    if (percent === null || !number || !bar) return;
    const write = () => {
      number.textContent = String(Math.round(shown.current.value));
    };
    if (prefersReducedMotion()) {
      shown.current.value = percent;
      write();
      gsap.set(bar, { scaleX: percent / 100 });
      return;
    }
    const tweens = [
      gsap.to(shown.current, { value: percent, duration: count, ease: "power1.out", onUpdate: write }),
      gsap.to(bar, { scaleX: percent / 100, duration: count, ease: "power1.out" }),
    ];
    return () => {
      for (const tween of tweens) tween.kill();
    };
  }, [percent, parts.number, parts.bar]);

  // The curtain lifts off the room as soon as it's ready, whatever the M is doing.
  useLayoutEffect(() => {
    const root = parts.root.current;
    if (!isLeaving || !root) return;
    if (prefersReducedMotion()) {
      onGone?.();
      return;
    }
    root.style.pointerEvents = "none";
    const tween = gsap.to(root, { yPercent: -100, duration: lift, ease: "power3.inOut", onComplete: onGone });
    return () => {
      tween.kill();
    };
  }, [isLeaving, onGone, parts.root]);
}

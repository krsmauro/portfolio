import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import type { RefObject } from "react";
import { MOTION } from "../../lib/motionConfig";
import { onFirstInput, useGsap } from "../../lib/useGsap";

gsap.registerPlugin(SplitText);

const { delay, item, stagger, char } = MOTION.hud;

/**
 * Once the room is ready: the name card comes in, the name letter by letter,
 * then the buttons, then the walking hint. Any key, click or tap skips to the
 * end. Only opacity and position move, so every button works throughout.
 */
export function useHudIntro(root: RefObject<HTMLElement | null>, isReady: boolean) {
  useGsap(
    root,
    (scope) => {
      if (!isReady) return;
      const name = SplitText.create(scope.querySelector(".hud-identity h1"), { type: "chars", aria: "auto" });
      const timeline = gsap
        .timeline({ delay, defaults: { duration: item, ease: "power3.out" } })
        .from(".hud-identity", { opacity: 0, y: -14 })
        .from(name.chars, { opacity: 0, yPercent: 70, stagger: char }, "<0.05")
        .from(".hud-identity p, .hud-identity .links", { opacity: 0, y: 6, stagger }, "<0.15")
        .from(".hud > *", { opacity: 0, y: -10, stagger }, "-=0.25")
        .from(".hud-hint", { opacity: 0, y: 14 }, "-=0.2");
      return onFirstInput(() => timeline.progress(1));
    },
    [isReady],
  );
}

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import type { RefObject } from "react";
import { MOTION } from "../lib/motionConfig";
import { useGsap } from "../lib/useGsap";

gsap.registerPlugin(ScrollTrigger, SplitText);

const { item, rise, stagger } = MOTION.list;
const REVEALED = ".section-title, .entry, .education, .paintings > li, .colophon .details, .list-footer";

/**
 * When the list shows: the name rises in letter by letter, then the rest of
 * the intro; each entry below rises in as it scrolls into view. Nothing is
 * hidden by CSS, so without JavaScript or with reduced motion all of it shows.
 */
export function useListReveal(root: RefObject<HTMLElement | null>, isHidden: boolean) {
  useGsap(
    root,
    (list) => {
      if (isHidden) return;
      const name = SplitText.create(list.querySelector(".intro .name"), { type: "chars", aria: "auto" });
      gsap
        .timeline({ delay: 0.12, defaults: { duration: item, ease: "power3.out" } })
        .from(".intro .kicker", { opacity: 0, y: 10 })
        .from(name.chars, { opacity: 0, yPercent: 35, stagger: 0.025 }, "<0.05")
        .from(".intro-aside > *", { opacity: 0, y: 16, stagger }, "<0.2");
      for (const element of list.querySelectorAll(REVEALED)) {
        gsap.from(element, {
          opacity: 0,
          y: rise,
          duration: item,
          ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 92%", once: true },
        });
      }
    },
    [isHidden],
  );
}

import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { type RefObject, useCallback } from "react";
import { prefersReducedMotion } from "../../lib/motion";
import { MOTION } from "../../lib/motionConfig";
import { useGsap } from "../../lib/useGsap";
import { PANEL } from "../logic/panel";

gsap.registerPlugin(SplitText);

const { slide, item, stagger, word, close } = MOTION.panel;

/** Wide screens get the panel as a column on the right; phones, as a sheet from the bottom. */
function offscreen(): gsap.TweenVars {
  return window.matchMedia(`(min-width: ${PANEL.sideBreakpoint}px)`).matches ? { xPercent: 100 } : { yPercent: 100 };
}

/**
 * The panel slides in, then its title word by word, and the rest in order:
 * meta line, text, screenshots. Only position and opacity move, so Close and
 * links work from the first frame. Call it after the dialog opens: SplitText
 * can't split the words of a hidden title cleanly.
 */
export function usePanelIntro(dialog: RefObject<HTMLDialogElement | null>) {
  useGsap(
    dialog,
    (panel) => {
      const title = SplitText.create(panel.querySelector("h2"), { type: "words", aria: "auto" });
      const rest = [...panel.children].filter((child) => !child.matches("h2, .panel-close"));
      gsap
        .timeline({ defaults: { ease: "power3.out", duration: item } })
        .from(panel, { ...offscreen(), duration: slide })
        .from(title.words, { opacity: 0, yPercent: 60, stagger: word }, slide * 0.4)
        .from(rest, { opacity: 0, y: 12, stagger }, slide * 0.5);
      return () => gsap.killTweensOf(panel);
    },
    [],
  );
}

/** Returns close(), which slides the panel out quickly and then closes the dialog. */
export function usePanelClose(dialog: RefObject<HTMLDialogElement | null>) {
  return useCallback(() => {
    const panel = dialog.current;
    if (!panel) return;
    if (prefersReducedMotion()) {
      panel.close();
      return;
    }
    gsap.to(panel, { ...offscreen(), duration: close, ease: "power2.in", overwrite: true, onComplete: () => panel.close() });
  }, [dialog]);
}

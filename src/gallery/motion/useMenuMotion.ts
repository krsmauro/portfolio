import { gsap } from "gsap";
import { type MouseEvent, type RefObject, useEffect } from "react";
import { prefersReducedMotion } from "../../lib/motion";
import { MOTION } from "../../lib/motionConfig";

const { item, stagger, close } = MOTION.menu;

/**
 * The Works menu's items come in one after another when it opens, and leave
 * in reverse when its button closes it. Returns the button's click handler.
 */
export function useMenuMotion(details: RefObject<HTMLDetailsElement | null>) {
  useEffect(() => {
    const menu = details.current;
    if (!menu) return;
    const items = () => menu.querySelectorAll("ul, li");
    const handleToggle = () => {
      if (!menu.open || prefersReducedMotion()) return;
      gsap.fromTo(items(), { opacity: 0, y: -6 }, { opacity: 1, y: 0, duration: item, stagger, ease: "power2.out", overwrite: true });
    };
    menu.addEventListener("toggle", handleToggle);
    return () => {
      menu.removeEventListener("toggle", handleToggle);
      gsap.killTweensOf(items());
    };
  }, [details]);

  return (event: MouseEvent) => {
    const menu = details.current;
    if (!menu?.open || prefersReducedMotion()) return;
    event.preventDefault();
    const items = menu.querySelectorAll("li");
    gsap.to(items, {
      opacity: 0,
      y: -6,
      duration: close,
      stagger: { each: stagger / 2, from: "end" },
      ease: "power2.in",
      overwrite: true,
      onComplete: () => {
        menu.open = false;
        gsap.set(items, { clearProps: "opacity,transform" });
      },
    });
  };
}

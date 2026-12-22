import { gsap } from "gsap";
import { type RefObject, useEffect } from "react";
import type { Light, Object3D } from "three";
import { prefersReducedMotion } from "../../lib/motion";
import { MOTION } from "../../lib/motionConfig";

const { duration, glow, lift } = MOTION.hover;

/** A work's spotlight brightens while the work has the pointer or focus. */
export function useGlow(light: RefObject<Light | null>, intensity: number, isLit: boolean) {
  useEffect(() => {
    const target = light.current;
    if (!target) return;
    const to = isLit ? intensity * glow : intensity;
    if (prefersReducedMotion()) {
      target.intensity = to;
      return;
    }
    const tween = gsap.to(target, { intensity: to, duration, ease: "power2.out" });
    return () => {
      tween.kill();
    };
  }, [light, intensity, isLit]);
}

/** A work eases a little out from the wall toward the visitor while it has the pointer or focus. */
export function useLift(object: RefObject<Object3D | null>, isLit: boolean) {
  useEffect(() => {
    const target = object.current;
    if (!target || prefersReducedMotion()) return;
    const tween = gsap.to(target.position, { z: isLit ? lift : 0, duration, ease: "power2.out" });
    return () => {
      tween.kill();
    };
  }, [object, isLit]);
}

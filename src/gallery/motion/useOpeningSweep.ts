import { gsap } from "gsap";
import { type RefObject, useEffect } from "react";
import { MOTION } from "../../lib/motionConfig";
import { onFirstInput } from "../../lib/useGsap";
import { openingPose } from "../logic/sweep";
import type { Pose } from "../logic/types";

export type CameraMode = "intro" | "follow" | "fly" | "hold";

/**
 * The opening shot, once the room is ready: the camera turns once round the
 * room and settles behind the figure. Any key, click or tap jumps to the end.
 */
export function useOpeningSweep(pose: RefObject<Pose>, mode: RefObject<CameraMode>, followGoal: () => Pose) {
  useEffect(() => {
    if (mode.current !== "intro") return;
    const progress = { t: 0 };
    const tween = gsap.to(progress, {
      t: 1,
      duration: MOTION.sweep.duration,
      ease: "power1.inOut",
      // A flight to a work takes the camera over from here.
      onUpdate: () => {
        if (mode.current === "intro") pose.current = openingPose(progress.t, MOTION.sweep.settleFrom, followGoal());
      },
      onComplete: () => {
        if (mode.current === "intro") mode.current = "follow";
      },
    });
    const stop = onFirstInput(() => tween.progress(1));
    return () => {
      stop();
      tween.kill();
    };
  }, [pose, mode, followGoal]);
}

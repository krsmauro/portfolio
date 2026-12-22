import { useFrame, useThree } from "@react-three/fiber";
import { gsap } from "gsap";
import { useCallback, useEffect, useRef, type RefObject } from "react";
import { PerspectiveCamera } from "three";
import { prefersReducedMotion } from "../lib/motion";
import { dampPose, followPose, keepEyeInRoom, mixPose } from "./logic/camera";
import { focusPose } from "./logic/focus";
import { fovFor } from "./logic/fov";
import { viewFor } from "./logic/panel";
import { sweepPose } from "./logic/sweep";
import type { Piece, Pose, Walker } from "./logic/types";
import { type CameraMode, useOpeningSweep } from "./motion/useOpeningSweep";

type Props = {
  walker: RefObject<Walker>;
  focused: Piece | null;
};

const FOLLOW_LAMBDA = 3.5;
const FLY_SECONDS = 1.1;

function followGoal(w: Walker): Pose {
  return keepEyeInRoom(followPose(w.position, w.heading));
}

/**
 * Opens with a sweep round the room, then follows the figure from behind.
 * When a work is chosen, GSAP flies the camera to it; when it's closed, back
 * to the figure. Reduced motion cuts.
 */
export function CameraRig({ walker, focused }: Props) {
  const camera = useThree((state) => state.camera);
  const size = useThree((state) => state.size);
  const pose = useRef<Pose>(prefersReducedMotion() ? followGoal(walker.current) : sweepPose(0));
  const mode = useRef<CameraMode>(prefersReducedMotion() ? "follow" : "intro");
  const goal = useCallback(() => followGoal(walker.current), [walker]);
  useOpeningSweep(pose, mode, goal);

  // Runs before the effect below, which reads the camera's fov.
  useEffect(() => {
    if (!(camera instanceof PerspectiveCamera)) return;
    camera.fov = fovFor(size.width / size.height);
    camera.updateProjectionMatrix();
  }, [camera, size]);

  useEffect(() => {
    // Nothing to fly back from unless a work was open.
    if (!focused && (mode.current === "follow" || mode.current === "intro")) return;
    const fov = camera instanceof PerspectiveCamera ? camera.fov : 50;
    const focusGoal = focused ? focusPose(focused, viewFor(size.width, size.height, fov)) : null;
    const start = pose.current;
    const progress = { t: 0 };
    mode.current = "fly";
    const tween = gsap.to(progress, {
      t: 1,
      duration: prefersReducedMotion() ? 0 : FLY_SECONDS,
      ease: "power3.inOut",
      // Flying back aims at where the figure is now, which may still be moving.
      onUpdate: () => {
        pose.current = mixPose(start, focusGoal ?? followGoal(walker.current), progress.t);
      },
      onComplete: () => {
        mode.current = focused ? "hold" : "follow";
      },
    });
    return () => {
      tween.kill();
    };
  }, [focused, camera, size, walker]);

  useFrame((_, delta) => {
    if (mode.current === "follow") {
      pose.current = dampPose(pose.current, followGoal(walker.current), FOLLOW_LAMBDA, Math.min(delta, 0.1));
    }
    const { eye, target } = pose.current;
    camera.position.set(eye[0], eye[1], eye[2]);
    camera.lookAt(target[0], target[1], target[2]);
  });

  return null;
}

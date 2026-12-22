import { useFrame, useThree } from "@react-three/fiber";
import { gsap } from "gsap";
import { useEffect, useRef, type RefObject } from "react";
import { PerspectiveCamera } from "three";
import { prefersReducedMotion } from "../lib/motion";
import { dampPose, followPose, keepEyeInRoom, mixPose } from "./logic/camera";
import { focusPose } from "./logic/focus";
import { ROOM } from "./logic/room";
import { fovFor } from "./logic/fov";
import { viewFor } from "./logic/panel";
import type { Piece, Pose, Walker } from "./logic/types";

type Props = {
  walker: RefObject<Walker>;
  focused: Piece | null;
};

/** High in the doorway, looking across the room at the title wall. The camera glides down from here. */
const ENTRANCE: Pose = { eye: [0, 3.0, ROOM.radius - 0.35], target: [0, 2.2, -ROOM.radius] };
const FOLLOW_LAMBDA = 3.5;
const FLY_SECONDS = 1.1;

function followGoal(w: Walker): Pose {
  return keepEyeInRoom(followPose(w.position, w.heading));
}

/**
 * Follows the figure from behind. When a work is chosen, GSAP flies the
 * camera to it; when it's closed, back to the figure. Reduced motion cuts.
 */
export function CameraRig({ walker, focused }: Props) {
  const camera = useThree((state) => state.camera);
  const size = useThree((state) => state.size);
  const pose = useRef<Pose>(prefersReducedMotion() ? followGoal(walker.current) : ENTRANCE);
  const mode = useRef<"follow" | "fly" | "hold">("follow");

  // Runs before the effect below, which reads the camera's fov.
  useEffect(() => {
    if (!(camera instanceof PerspectiveCamera)) return;
    camera.fov = fovFor(size.width / size.height);
    camera.updateProjectionMatrix();
  }, [camera, size]);

  useEffect(() => {
    if (!focused && mode.current === "follow") return;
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

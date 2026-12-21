import { useFrame } from "@react-three/fiber";
import { type RefObject, useRef } from "react";
import type { Group } from "three";
import { wrapAngle } from "../logic/angles";
import { STRIDE } from "../logic/footPath";
import { blendPose, idlePose, walkPose, type Arm } from "../logic/gait";
import { solveLeg } from "../logic/legIk";
import type { Walker } from "../logic/types";
import { TURN_SPEED, WALK_SPEED } from "../logic/walk";

type LegJoints = { hip: Group | null; knee: Group | null; ankle: Group | null };
type ArmJoints = { shoulder: Group | null; elbow: Group | null };

/** The joints the motion drives, filled in by the mannequin's refs. Index 0 is left, 1 right. */
export type Rig = {
  root: Group | null;
  pelvis: Group | null;
  spine: Group | null;
  head: Group | null;
  legs: LegJoints[];
  arms: ArmJoints[];
};

/** How quickly the body settles into walking or standing, per second. */
const BLEND_RATE = 7;
/** Arms hang a little away from the body, so they clear the hips. */
const ARM_OUT = 0.1;

function setArm(joints: ArmJoints | undefined, arm: Arm, side: -1 | 1) {
  if (!joints?.shoulder || !joints.elbow) return;
  joints.shoulder.rotation.set(arm.swing, 0, side * ARM_OUT);
  joints.elbow.rotation.x = arm.elbow;
}

/**
 * Every frame: moves the mannequin to the walker, advances the gait by the
 * distance walked (so feet don't slide), blends walking with standing, and
 * solves both legs so the feet land on the floor.
 */
export function useMannequinMotion(walker: RefObject<Walker>, rig: RefObject<Rig>) {
  const phase = useRef(0);
  const weight = useRef(0);
  const lastHeading = useRef(walker.current.heading);

  useFrame(({ clock }, delta) => {
    const dt = Math.min(delta, 0.1);
    const w = walker.current;
    const r = rig.current;
    if (!r.root || !r.pelvis || !r.spine || !r.head) return;

    const turnRate = dt > 0 ? Math.abs(wrapAngle(w.heading - lastHeading.current)) / dt : 0;
    lastHeading.current = w.heading;
    // Turning on the spot still takes small steps.
    const turning = Math.abs(w.speed) < 0.2 ? Math.min(1, turnRate / TURN_SPEED) : 0;
    phase.current += (w.speed / STRIDE + turning * 0.9) * dt;
    const goal = Math.max(Math.min(1, Math.abs(w.speed) / WALK_SPEED), turning * 0.55);
    weight.current += (goal - weight.current) * Math.min(1, dt * BLEND_RATE);

    const pose = blendPose(idlePose(clock.elapsedTime), walkPose(phase.current), weight.current);
    r.root.position.set(w.position.x, 0, w.position.z);
    r.root.rotation.y = w.heading;
    r.pelvis.position.set(pose.pelvisSway, pose.pelvisHeight, 0);
    r.pelvis.rotation.set(0, pose.pelvisYaw, pose.pelvisRoll);
    r.spine.rotation.set(-pose.chestPitch, pose.chestYaw, pose.chestRoll);
    r.head.rotation.set(pose.headPitch, pose.headYaw, 0);

    [pose.left, pose.right].forEach((foot, i) => {
      const leg = r.legs[i];
      if (!leg?.hip || !leg.knee || !leg.ankle) return;
      const angles = solveLeg(pose.pelvisHeight, foot);
      leg.hip.rotation.x = angles.hip;
      leg.knee.rotation.x = -angles.knee;
      leg.ankle.rotation.x = angles.ankle;
    });
    setArm(r.arms[0], pose.leftArm, -1);
    setArm(r.arms[1], pose.rightArm, 1);
  });
}

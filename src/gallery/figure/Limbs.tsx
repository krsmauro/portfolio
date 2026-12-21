import type { RefObject } from "react";
import type { Group, Material } from "three";
import { BODY } from "../logic/body";
import type { MannequinShapes } from "./shapes";
import type { Rig } from "./useMannequinMotion";

type Props = {
  /** -1 is the figure's left (it faces -z, so its left is -x), 1 its right. */
  side: -1 | 1;
  shapes: MannequinShapes;
  wood: Material;
  joint: Material;
  rig: RefObject<Rig>;
};

/** Index into the rig's legs and arms: 0 left, 1 right. */
const slot = (side: -1 | 1) => (side === -1 ? 0 : 1);

/** A carved segment hanging from its joint, with a small gap for the ball. */
function Segment({ geometry, material }: { geometry: MannequinShapes["thigh"]; material: Material }) {
  return <mesh geometry={geometry} material={material} position-y={-0.02} castShadow receiveShadow />;
}

function Ball({ shapes, material, radius }: { shapes: MannequinShapes; material: Material; radius: number }) {
  return <mesh geometry={shapes.joint} material={material} scale={radius} castShadow receiveShadow />;
}

/** Half the foot's height: at the toes, and at the heel. */
const FOOT = { half: 0.032, heel: 0.036 };

/** Hip ball, thigh, knee ball, shin, ankle ball and a wedge-shaped foot. */
export function Leg({ side, shapes, wood, joint, rig }: Props) {
  const i = slot(side);
  const leg = (rig.current.legs[i] ??= { hip: null, knee: null, ankle: null });
  const keep = (key: "hip" | "knee" | "ankle") => (g: Group | null) => {
    leg[key] = g;
  };
  return (
    <group ref={keep("hip")} position-x={side * BODY.hipSpread}>
      <Ball shapes={shapes} material={joint} radius={0.052} />
      <Segment geometry={shapes.thigh} material={wood} />
      <group ref={keep("knee")} position-y={-BODY.thigh}>
        <Ball shapes={shapes} material={joint} radius={0.04} />
        <Segment geometry={shapes.shin} material={wood} />
        <group ref={keep("ankle")} position-y={-BODY.shin}>
          <Ball shapes={shapes} material={joint} radius={0.029} />
          {/* The foot runs forward (-z) from just behind the ankle; its sole rests on the floor.
              A rounded heel under the ankle makes it a wedge, thick at the back. */}
          <mesh
            geometry={shapes.joint}
            material={wood}
            position={[0, -BODY.ankleHeight + FOOT.half, -(BODY.toe - BODY.heel) / 2]}
            scale={[0.044, FOOT.half, (BODY.toe + BODY.heel) / 2]}
            castShadow
            receiveShadow
          />
          <mesh
            geometry={shapes.joint}
            material={wood}
            position={[0, -BODY.ankleHeight + FOOT.heel, 0.012]}
            scale={[0.04, FOOT.heel, 0.05]}
            castShadow
          />
        </group>
      </group>
    </group>
  );
}

/** Shoulder ball, upper arm, elbow ball, forearm, wrist ball and a mitten hand. */
export function Arm({ side, shapes, wood, joint, rig }: Props) {
  const i = slot(side);
  const arm = (rig.current.arms[i] ??= { shoulder: null, elbow: null });
  const keep = (key: "shoulder" | "elbow") => (g: Group | null) => {
    arm[key] = g;
  };
  return (
    <group ref={keep("shoulder")} position={[side * BODY.shoulderSpread, BODY.shoulderHeight, 0]}>
      <Ball shapes={shapes} material={joint} radius={0.044} />
      <Segment geometry={shapes.upperArm} material={wood} />
      <group ref={keep("elbow")} position-y={-BODY.upperArm}>
        <Ball shapes={shapes} material={joint} radius={0.032} />
        <Segment geometry={shapes.forearm} material={wood} />
        <group position-y={-BODY.forearm}>
          <Ball shapes={shapes} material={joint} radius={0.024} />
          <mesh geometry={shapes.joint} material={wood} position-y={-0.085} scale={[0.02, 0.085, 0.043]} castShadow />
          <mesh geometry={shapes.joint} material={wood} position={[0, -0.05, -0.035]} scale={[0.016, 0.04, 0.016]} rotation-x={0.5} castShadow />
        </group>
      </group>
    </group>
  );
}

import { useEffect, useMemo, useRef, type RefObject } from "react";
import type { Group, Material } from "three";
import { BODY } from "../logic/body";
import type { Walker } from "../logic/types";
import type { SurfaceTextures } from "../room/useSurfaceTextures";
import { ContactShadow } from "./ContactShadow";
import { Arm, Leg } from "./Limbs";
import { mannequinShapes } from "./shapes";
import { type Rig, useMannequinMotion } from "./useMannequinMotion";
import { useWoodMaterials } from "./useWoodMaterials";

type Props = {
  walker: RefObject<Walker>;
  textures: SurfaceTextures;
  /** Hidden while the camera looks at a work, so the figure never blocks it. */
  isHidden: boolean;
};

function emptyRig(): Rig {
  return { root: null, pelvis: null, spine: null, head: null, legs: [], arms: [] };
}

/**
 * The visitor: an artist's wooden posing mannequin, turned beech with ball
 * joints, about 1.8 m tall. Its walk is computed every frame (see gait.ts).
 */
export function Mannequin({ walker, textures, isHidden }: Props) {
  const shapes = useMemo(mannequinShapes, []);
  useEffect(() => () => Object.values(shapes).forEach((g) => g.dispose()), [shapes]);
  const { wood, joint } = useWoodMaterials(textures);
  const rig = useRef<Rig>(emptyRig());
  useMannequinMotion(walker, rig);
  const set = <K extends "root" | "pelvis" | "spine" | "head">(key: K) => (g: Group | null) => {
    rig.current[key] = g;
  };
  const part = (geometry: keyof typeof shapes, material: Material, extra = {}) => ({
    geometry: shapes[geometry],
    material,
    castShadow: true,
    receiveShadow: true,
    ...extra,
  });

  return (
    <group ref={set("root")} visible={!isHidden}>
      <ContactShadow />
      <group ref={set("pelvis")}>
        <mesh {...part("pelvis", wood, { scale: [1, 1, 0.72] })} />
        {([-1, 1] as const).map((side) => (
          <Leg key={side} side={side} shapes={shapes} wood={wood} joint={joint} rig={rig} />
        ))}
        <group ref={set("spine")} position-y={BODY.waist}>
          <mesh {...part("joint", joint, { scale: [0.075, 0.06, 0.06] })} />
          <group position-y={0.035}>
            <mesh {...part("chest", wood, { scale: [0.92, 1, 0.62] })} />
            {([-1, 1] as const).map((side) => (
              <Arm key={side} side={side} shapes={shapes} wood={wood} joint={joint} rig={rig} />
            ))}
            <group position-y={0.385}>
              <mesh {...part("neck", wood, { position: [0, BODY.neck, 0] })} />
              <group ref={set("head")} position-y={BODY.neck}>
                <mesh {...part("joint", joint, { scale: 0.034 })} />
                <mesh {...part("head", wood, { position: [0, 0.01, 0.006], scale: [1, 1, 1.12], "rotation-x": -0.08 })} />
              </group>
            </group>
          </group>
        </group>
      </group>
    </group>
  );
}

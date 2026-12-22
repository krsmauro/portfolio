import type { Texture } from "three";
import { besideOnWall } from "../logic/ring";
import type { Vec3 } from "../logic/types";
import { LABEL_SIZE } from "../textures/label";

export type LabelPlace = {
  /** In the work's own space: x to the right of it, y up, z out of the wall. */
  position: Vec3;
  /** Turned a little, to lie flat on the curved wall. */
  rotationY: number;
};

type Props = LabelPlace & { texture: Texture };

const THICKNESS = 0.005;

/** A white board label on the wall, a few millimeters thick. */
export function WallLabel({ texture, position, rotationY }: Props) {
  return (
    <group position={position} rotation-y={rotationY}>
      <mesh position-z={THICKNESS / 2} receiveShadow>
        <boxGeometry args={[LABEL_SIZE.width, LABEL_SIZE.height, THICKNESS]} />
        <meshStandardMaterial color="#fbfaf7" roughness={0.85} />
      </mesh>
      <mesh position-z={THICKNESS + 0.0005}>
        <planeGeometry args={[LABEL_SIZE.width, LABEL_SIZE.height]} />
        <meshStandardMaterial map={texture} roughness={0.85} />
      </mesh>
    </group>
  );
}

const GAP = 0.16;
const LABEL_CENTER_Y = 1.28;

/** Where a work's label goes: to its right, low, where museums put them. In the work's space. */
export function labelBeside(width: number, centerY: number): LabelPlace {
  const { x, z, rotationY } = besideOnWall(width, GAP, LABEL_SIZE.width);
  return { position: [x, LABEL_CENTER_Y - centerY, z], rotationY };
}

/** How far right of a work's middle its spotlight aims, so the beam takes in the label too. */
export function labelReach(width: number): number {
  return (width / 2 + GAP + LABEL_SIZE.width / 2) * 0.35;
}

import type { Texture } from "three";
import type { Vec3 } from "../logic/types";
import { LABEL_SIZE } from "../textures/label";

type Props = {
  texture: Texture;
  /** In the work's own space: x to the right of it, y up, z out of the wall. */
  position: Vec3;
};

const THICKNESS = 0.005;

/** A white board label on the wall, a few millimeters thick. */
export function WallLabel({ texture, position }: Props) {
  return (
    <group position={position}>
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

/** Where a work's label goes: to its right, low, where museums put them. In the work's space. */
export function labelBeside(width: number, centerY: number): Vec3 {
  const labelCenterY = 1.28;
  return [width / 2 + 0.16 + LABEL_SIZE.width / 2, labelCenterY - centerY, 0];
}

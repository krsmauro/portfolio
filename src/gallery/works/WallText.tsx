import type { Texture } from "three";
import type { Vec3 } from "../logic/types";

type Props = {
  texture: Texture;
  width: number;
  height: number;
  position: Vec3;
  rotationY: number;
};

/** Text cut from matte vinyl and applied to the wall: lit like the wall, with nothing behind it. */
export function WallText({ texture, width, height, position, rotationY }: Props) {
  return (
    <mesh position={position} rotation-y={rotationY}>
      <planeGeometry args={[width, height]} />
      <meshStandardMaterial map={texture} transparent depthWrite={false} roughness={0.9} polygonOffset polygonOffsetFactor={-2} />
    </mesh>
  );
}

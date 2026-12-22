import { useEffect, useMemo } from "react";
import type { Texture } from "three";
import { ROOM } from "../logic/room";
import type { Vec3 } from "../logic/types";
import { ON_WALL } from "../wallTexts";
import { bentPlaneGeometry } from "./geometry";

type Props = {
  texture: Texture;
  width: number;
  height: number;
  position: Vec3;
  rotationY: number;
};

/** Text cut from matte vinyl and applied to the round wall: lit like the wall, with nothing behind it. */
export function WallText({ texture, width, height, position, rotationY }: Props) {
  const geometry = useMemo(() => bentPlaneGeometry(width, height, ROOM.radius - ON_WALL), [width, height]);
  useEffect(() => () => geometry.dispose(), [geometry]);
  return (
    <mesh geometry={geometry} position={position} rotation-y={rotationY}>
      <meshStandardMaterial map={texture} transparent depthWrite={false} roughness={0.9} polygonOffset polygonOffsetFactor={-2} />
    </mesh>
  );
}

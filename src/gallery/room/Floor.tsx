import { MeshReflectorMaterial } from "@react-three/drei";
import type { ThreeEvent } from "@react-three/fiber";
import { useLayoutEffect } from "react";
import { ROOM } from "../logic/room";
import type { Vec2 } from "../logic/types";
import type { SurfaceTextures } from "./useSurfaceTextures";

type Props = {
  textures: SurfaceTextures;
  /** Phones get a cheaper, blurrier reflection. */
  isLowPower: boolean;
  onFloorClick: (point: Vec2) => void;
};

/** One texture tile covers this many meters of floor (the source photo's real size). */
const TILE = 1.7;

/** Oiled oak boards with a soft, blurred reflection of the room. Clicking walks there. */
export function Floor({ textures, isLowPower, onFloorClick }: Props) {
  const { floorColor, floorNormal, floorRough } = textures;

  useLayoutEffect(() => {
    // A circle's uv runs 0 to 1 across its whole width.
    const repeat = (ROOM.radius * 2) / TILE;
    for (const texture of [floorColor, floorNormal, floorRough]) texture.repeat.set(repeat, repeat);
  }, [floorColor, floorNormal, floorRough]);

  function handleClick(event: ThreeEvent<MouseEvent>) {
    event.stopPropagation();
    onFloorClick({ x: event.point.x, z: event.point.z });
  }

  return (
    <mesh rotation-x={-Math.PI / 2} receiveShadow onClick={handleClick}>
      <circleGeometry args={[ROOM.radius, 128]} />
      <MeshReflectorMaterial
        map={floorColor}
        normalMap={floorNormal}
        normalScale={[0.6, 0.6]}
        roughnessMap={floorRough}
        roughness={0.85}
        color="#d9cbbb"
        resolution={isLowPower ? 256 : 1024}
        blur={isLowPower ? [120, 40] : [500, 160]}
        mixBlur={1}
        mixStrength={1.6}
        mixContrast={1}
        mirror={0}
        depthScale={0.6}
        minDepthThreshold={0.4}
        maxDepthThreshold={1.2}
        metalness={0}
      />
    </mesh>
  );
}

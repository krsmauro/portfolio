import { useEffect, useMemo } from "react";
import type { Texture } from "three";
import { DOOR, ROOM } from "../logic/room";
import { shadeMapTexture } from "../textures/shadeMap";
import type { SurfaceTextures } from "./useSurfaceTextures";
import { wallGeometry } from "./wallGeometry";

type Props = {
  textures: SurfaceTextures;
  color: string;
};

const { width, depth, height } = ROOM;
const PLASTER_TILE = 3.2;
const SKIRTING = { height: 0.075, depth: 0.014 };

type WallSpec = {
  name: string;
  length: number;
  position: [number, number, number];
  rotationY: number;
  hasDoor: boolean;
};

const WALLS: WallSpec[] = [
  { name: "north", length: width, position: [0, 0, -depth / 2], rotationY: 0, hasDoor: false },
  { name: "south", length: width, position: [0, 0, depth / 2], rotationY: Math.PI, hasDoor: true },
  { name: "east", length: depth, position: [width / 2, 0, 0], rotationY: -Math.PI / 2, hasDoor: false },
  { name: "west", length: depth, position: [-width / 2, 0, 0], rotationY: Math.PI / 2, hasDoor: false },
];

/** Skirting boards run along the foot of a wall, except across a doorway: [start, end] along the wall. */
function skirtingRuns(wall: WallSpec): [number, number][] {
  const half = wall.length / 2;
  return wall.hasDoor ? [[-half, -DOOR.width / 2], [DOOR.width / 2, half]] : [[-half, half]];
}

function Wall({ wall, textures, color }: { wall: WallSpec; textures: SurfaceTextures; color: string }) {
  const geometry = useMemo(
    () => wallGeometry(wall.length, height, PLASTER_TILE, wall.hasDoor ? DOOR : undefined),
    [wall],
  );
  const shade = useMemo<Texture>(() => {
    const texture = shadeMapTexture(wall.length, height);
    texture.channel = 1;
    return texture;
  }, [wall]);
  useEffect(() => () => {
    geometry.dispose();
    shade.dispose();
  }, [geometry, shade]);

  return (
    <group position={wall.position} rotation-y={wall.rotationY}>
      <mesh geometry={geometry} receiveShadow>
        <meshStandardMaterial
          color={color}
          normalMap={textures.wallNormal}
          normalScale={[0.03, 0.03]}
          roughness={0.92}
          aoMap={shade}
        />
      </mesh>
      {skirtingRuns(wall).map(([from, to]) => (
        <mesh key={from} position={[(from + to) / 2, SKIRTING.height / 2, SKIRTING.depth / 2]} receiveShadow>
          <boxGeometry args={[to - from, SKIRTING.height, SKIRTING.depth]} />
          <meshStandardMaterial color={color} roughness={0.45} />
        </mesh>
      ))}
    </group>
  );
}

/** Four plastered walls with skirting boards, a doorway in the south one, darker toward the corners. */
export function Walls({ textures, color }: Props) {
  return (
    <>
      {WALLS.map((wall) => (
        <Wall key={wall.name} wall={wall} textures={textures} color={color} />
      ))}
    </>
  );
}

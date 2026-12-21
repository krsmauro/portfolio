import { RoundedBox } from "@react-three/drei";
import { BENCH } from "../logic/room";
import type { SurfaceTextures } from "./useSurfaceTextures";

type Props = { textures: SurfaceTextures };

const TOP = 0.05;
const STEEL = "#1b1b1c";
const LEG = 0.03;

/** One blackened-steel leg frame: two posts and a foot rail, across the bench's width. */
function LegFrame({ z }: { z: number }) {
  const width = BENCH.halfX * 2 - 0.06;
  const postHeight = BENCH.height - TOP;
  return (
    <group position-z={z}>
      {[-width / 2, width / 2].map((x) => (
        <mesh key={x} position={[x, postHeight / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[LEG, postHeight, LEG * 2]} />
          <meshStandardMaterial color={STEEL} roughness={0.55} metalness={0.6} />
        </mesh>
      ))}
      <mesh position={[0, LEG / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[width, LEG, LEG * 2]} />
        <meshStandardMaterial color={STEEL} roughness={0.55} metalness={0.6} />
      </mesh>
    </group>
  );
}

/** A gallery bench: a thick oak top on two steel frames, facing the paintings. */
export function Bench({ textures }: Props) {
  const length = BENCH.halfZ * 2;
  return (
    <group position={[BENCH.x, 0, BENCH.z]}>
      <RoundedBox
        args={[BENCH.halfX * 2, TOP, length]}
        radius={0.012}
        smoothness={3}
        position-y={BENCH.height - TOP / 2}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          map={textures.woodColor}
          normalMap={textures.woodNormal}
          roughnessMap={textures.woodRough}
          color="#b98e62"
          roughness={0.7}
        />
      </RoundedBox>
      <LegFrame z={-length / 2 + 0.18} />
      <LegFrame z={length / 2 - 0.18} />
    </group>
  );
}

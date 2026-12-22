import { BENCH } from "../logic/room";
import type { SurfaceTextures } from "./useSurfaceTextures";

type Props = { textures: SurfaceTextures };

const TOP = 0.05;
const STEEL = "#1b1b1c";
/** The drum stands back from the seat's edge, so the seat seems to float. */
const DRUM_INSET = 0.16;
const PLINTH = 0.03;

/** A round gallery bench in the middle of the room: a thick ash top on a dark drum. */
export function Bench({ textures }: Props) {
  const drumHeight = BENCH.height - TOP - PLINTH;
  return (
    <group position={[BENCH.x, 0, BENCH.z]}>
      <mesh position-y={BENCH.height - TOP / 2} castShadow receiveShadow>
        <cylinderGeometry args={[BENCH.radius, BENCH.radius - 0.008, TOP, 96]} />
        <meshStandardMaterial
          map={textures.woodColor}
          normalMap={textures.woodNormal}
          roughnessMap={textures.woodRough}
          color="#c9a47c"
          roughness={0.7}
        />
      </mesh>
      <mesh position-y={PLINTH + drumHeight / 2} castShadow receiveShadow>
        <cylinderGeometry args={[BENCH.radius - DRUM_INSET, BENCH.radius - DRUM_INSET, drumHeight, 64]} />
        <meshStandardMaterial color={STEEL} roughness={0.55} metalness={0.6} />
      </mesh>
      {/* A recessed plinth, so the drum doesn't seem to sink into the floor. */}
      <mesh position-y={PLINTH / 2} receiveShadow>
        <cylinderGeometry args={[BENCH.radius - DRUM_INSET - 0.02, BENCH.radius - DRUM_INSET - 0.02, PLINTH, 64]} />
        <meshStandardMaterial color="#0d0d0e" roughness={0.7} />
      </mesh>
    </group>
  );
}

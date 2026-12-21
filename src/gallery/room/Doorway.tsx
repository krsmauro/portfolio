import { BackSide } from "three";
import { DOOR, ROOM } from "../logic/room";

const CORRIDOR = 2.4;

/** A dim passage behind the doorway, so the door opens onto somewhere instead of onto nothing. */
export function Doorway() {
  return (
    <mesh position={[0, DOOR.height / 2, ROOM.depth / 2 + CORRIDOR / 2]}>
      <boxGeometry args={[DOOR.width, DOOR.height, CORRIDOR]} />
      <meshStandardMaterial color="#6f6860" roughness={0.95} side={BackSide} />
    </mesh>
  );
}

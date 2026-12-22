import { BackSide } from "three";
import { DOOR, ROOM } from "../logic/room";

const CORRIDOR = 2.4;
/** Where the round wall meets the sides of the doorway. */
const JAMB_Z = ROOM.radius * Math.cos(DOOR.width / 2 / ROOM.radius);

/**
 * A dim passage behind the doorway, so the door opens onto somewhere instead
 * of onto nothing. Its floor sits just under the room's, so the two never flicker.
 */
export function Doorway() {
  return (
    <mesh position={[0, DOOR.height / 2 - 0.005, JAMB_Z - 0.02 + CORRIDOR / 2]}>
      <boxGeometry args={[DOOR.width, DOOR.height + 0.01, CORRIDOR]} />
      <meshStandardMaterial color="#6f6860" roughness={0.95} side={BackSide} />
    </mesh>
  );
}

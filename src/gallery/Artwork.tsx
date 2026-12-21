import type { ThreeEvent } from "@react-three/fiber";
import { useMemo } from "react";
import { Object3D, type Texture } from "three";
import { ROOM } from "./logic/room";
import type { Piece } from "./logic/types";
import { PLAQUE_SIZE } from "./textures/plaque";
import { usePointerCursor } from "./usePointerCursor";

type Props = {
  piece: Piece;
  picture: Texture;
  plaque: Texture;
  frameColor: string;
  onSelect: (id: string) => void;
};

const FRAME = 0.05;
const SPOT_COLOR = "#fff2dc";

/** One framed work with its plaque, lit by its own spotlight from the ceiling. */
export function Artwork({ piece, picture, plaque, frameColor, onSelect }: Props) {
  const spotTarget = useMemo(() => new Object3D(), []);
  const cursor = usePointerCursor();
  const { width, height } = piece;

  function handleClick(event: ThreeEvent<MouseEvent>) {
    event.stopPropagation();
    onSelect(piece.id);
  }

  return (
    <group position={piece.center} rotation-y={piece.rotationY}>
      <mesh position-z={0.025} onClick={handleClick} {...cursor}>
        <boxGeometry args={[width + FRAME * 2, height + FRAME * 2, 0.05]} />
        <meshLambertMaterial color={frameColor} />
      </mesh>
      <mesh position-z={0.051} onClick={handleClick} {...cursor}>
        <planeGeometry args={[width, height]} />
        <meshLambertMaterial map={picture} />
      </mesh>
      <mesh position={[width / 2 + 0.12 + PLAQUE_SIZE.width / 2, -height / 2 + PLAQUE_SIZE.height / 2, 0.01]}>
        <planeGeometry args={[PLAQUE_SIZE.width, PLAQUE_SIZE.height]} />
        <meshBasicMaterial map={plaque} toneMapped={false} />
      </mesh>
      <primitive object={spotTarget} />
      <spotLight
        position={[0, ROOM.height - piece.center[1] - 0.15, 1.7]}
        target={spotTarget}
        color={SPOT_COLOR}
        intensity={22}
        angle={0.42}
        penumbra={0.75}
        distance={7}
        decay={2}
      />
    </group>
  );
}

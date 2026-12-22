import type { ThreeEvent } from "@react-three/fiber";
import { useEffect, useMemo } from "react";
import type { Texture } from "three";
import { ArtSpot } from "../lighting/ArtSpot";
import { spotFor } from "../logic/spot";
import type { Piece } from "../logic/types";
import { usePointerCursor } from "../usePointerCursor";
import { canvasGeometry } from "./geometry";
import { labelBeside, labelReach, WallLabel } from "./WallLabel";

type Props = {
  piece: Piece;
  photo: Texture;
  label: Texture;
  /** Thick paint: the photo also raises the surface, so the spotlight catches the ridges. */
  isImpasto: boolean;
  onSelect: (id: string) => void;
};

const DEPTH = 0.038;
const OFF_WALL = 0.012;

/** A painting on a stretched canvas, hung unframed, with its label and its own spotlight. */
export function PaintingWork({ piece, photo, label, isImpasto, onSelect }: Props) {
  const cursor = usePointerCursor();
  const geometry = useMemo(() => canvasGeometry(piece.width, piece.height, DEPTH), [piece.width, piece.height]);
  useEffect(() => () => geometry.dispose(), [geometry]);
  const aim = useMemo(() => spotFor(piece.center, piece.rotationY, labelReach(piece.width)), [piece]);

  function handleClick(event: ThreeEvent<MouseEvent>) {
    event.stopPropagation();
    onSelect(piece.id);
  }

  return (
    <>
      <group position={piece.center} rotation-y={piece.rotationY}>
        <mesh geometry={geometry} position-z={OFF_WALL + DEPTH / 2} castShadow receiveShadow onClick={handleClick} {...cursor}>
          <meshStandardMaterial
            map={photo}
            roughness={isImpasto ? 0.82 : 0.6}
            bumpMap={photo}
            bumpScale={isImpasto ? 6 : 1.5}
          />
        </mesh>
        <WallLabel texture={label} {...labelBeside(piece.width, piece.center[1])} />
      </group>
      <ArtSpot from={aim.from} to={aim.to} radius={Math.max(piece.width, piece.height) / 2 + labelReach(piece.width)} intensity={34} />
    </>
  );
}

import type { ThreeEvent } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import type { Group, Texture } from "three";
import { ArtSpot } from "../lighting/ArtSpot";
import { spotFor } from "../logic/spot";
import type { Piece } from "../logic/types";
import { useLift } from "../motion/useHoverMotion";
import { usePointerCursor } from "../usePointerCursor";
import type { HighlightProps } from "./highlight";
import { frameGeometry } from "./geometry";
import { labelBeside, labelReach, WallLabel } from "./WallLabel";

type Props = HighlightProps & {
  piece: Piece;
  print: Texture;
  label: Texture;
  onSelect: (id: string) => void;
};

/** The black oak moulding's face width and depth, in meters. */
export const MOULDING = { width: 0.035, depth: 0.04 } as const;

/** The size of the matted print inside the frame, so the print texture can be drawn to fit. */
export function printAspect(piece: { width: number; height: number }): number {
  return (piece.width - MOULDING.width * 2) / (piece.height - MOULDING.width * 2);
}

/** A matted print under glass, in a black frame, with its label and spotlight. */
export function FramedPrint({ piece, print, label, onSelect, isLit, onHighlight }: Props) {
  const cursor = usePointerCursor((isOver) => onHighlight(isOver ? piece.id : null));
  const lifted = useRef<Group>(null);
  useLift(lifted, isLit);
  const frame = useMemo(() => frameGeometry(piece.width, piece.height, MOULDING.width, MOULDING.depth), [piece]);
  useEffect(() => () => frame.dispose(), [frame]);
  const aim = useMemo(() => spotFor(piece.center, piece.rotationY, labelReach(piece.width)), [piece]);
  const inner: [number, number] = [piece.width - MOULDING.width * 2, piece.height - MOULDING.width * 2];

  function handleClick(event: ThreeEvent<MouseEvent>) {
    event.stopPropagation();
    onSelect(piece.id);
  }

  return (
    <>
      <group position={piece.center} rotation-y={piece.rotationY} onClick={handleClick} {...cursor}>
        <group ref={lifted}>
          <mesh geometry={frame} castShadow receiveShadow>
            <meshStandardMaterial color="#1c1a18" roughness={0.42} metalness={0.05} />
          </mesh>
          <mesh position-z={0.012}>
            <planeGeometry args={inner} />
            <meshStandardMaterial map={print} roughness={0.9} />
          </mesh>
          <mesh position-z={MOULDING.depth - 0.012}>
            <planeGeometry args={inner} />
            <meshStandardMaterial color="#ffffff" transparent opacity={0.07} roughness={0.03} envMapIntensity={3} depthWrite={false} />
          </mesh>
        </group>
        <WallLabel texture={label} {...labelBeside(piece.width, piece.center[1])} />
      </group>
      <ArtSpot from={aim.from} to={aim.to} radius={Math.max(piece.width, piece.height) / 2 + labelReach(piece.width)} intensity={30} isLit={isLit} />
    </>
  );
}

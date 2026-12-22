import type { ThreeEvent } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import type { Group, Texture } from "three";
import { ArtSpot } from "../lighting/ArtSpot";
import { spotFor } from "../logic/spot";
import type { Piece } from "../logic/types";
import { useLift } from "../motion/useHoverMotion";
import { usePointerCursor } from "../usePointerCursor";
import type { HighlightProps } from "./highlight";
import { useLoopingVideo } from "./useLoopingVideo";
import { labelBeside, labelReach, WallLabel } from "./WallLabel";

type Props = HighlightProps & {
  piece: Piece;
  /** Shown until the video can play, and instead of it if it can't. */
  poster: Texture;
  label: Texture;
  onSelect: (id: string) => void;
};

const BEZEL = 0.02;
const DEPTH = 0.035;
const OFF_WALL = 0.01;

/** The latest job: a slim screen on the wall looping the product video, with its label. */
export function ScreenWork({ piece, poster, label, onSelect, isLit, onHighlight }: Props) {
  const cursor = usePointerCursor((isOver) => onHighlight(isOver ? piece.id : null));
  const lifted = useRef<Group>(null);
  useLift(lifted, isLit);
  const video = useLoopingVideo("/legalware/legalware-loop.mp4");
  const outerWidth = piece.width + BEZEL * 2;
  // The screen lights itself; the spot is for the bezel and the label beside it.
  const aim = useMemo(() => spotFor(piece.center, piece.rotationY, labelReach(outerWidth) * 2), [piece, outerWidth]);

  function handleClick(event: ThreeEvent<MouseEvent>) {
    event.stopPropagation();
    onSelect(piece.id);
  }

  return (
    <>
      <group position={piece.center} rotation-y={piece.rotationY}>
        <group ref={lifted} onClick={handleClick} {...cursor}>
          <mesh position-z={OFF_WALL + DEPTH / 2} castShadow receiveShadow>
            <boxGeometry args={[outerWidth, piece.height + BEZEL * 2, DEPTH]} />
            <meshStandardMaterial color="#0c0c0d" roughness={0.3} metalness={0.3} />
          </mesh>
          <mesh position-z={OFF_WALL + DEPTH + 0.0005}>
            <planeGeometry args={[piece.width, piece.height]} />
            <meshBasicMaterial map={video ?? poster} toneMapped={false} />
          </mesh>
        </group>
        <WallLabel texture={label} {...labelBeside(outerWidth, piece.center[1])} />
      </group>
      <ArtSpot from={aim.from} to={aim.to} radius={0.45} intensity={20} isLit={isLit} />
    </>
  );
}

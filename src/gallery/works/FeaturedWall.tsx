import type { ThreeEvent } from "@react-three/fiber";
import { useMemo } from "react";
import type { Texture } from "three";
import { ArtSpot } from "../lighting/ArtSpot";
import { spotFor } from "../logic/spot";
import type { Piece, Vec3 } from "../logic/types";
import { usePointerCursor } from "../usePointerCursor";
import { LABEL_SIZE } from "../textures/label";
import { useLoopingVideo } from "./useLoopingVideo";
import { WallLabel } from "./WallLabel";

type Props = {
  piece: Piece;
  poster: Texture;
  logo: Texture;
  /** The two screenshots that flank the screen: left, then right. */
  shots: [Texture, Texture];
  label: Texture;
  onSelect: (id: string) => void;
};

const BEZEL = 0.025;
const SCREEN_DEPTH = 0.045;
const SHOT_HEIGHT = 0.95;
const GAP = 0.6;
const LOGO_WIDTH = 1.2;

function aspectOf(texture: Texture): number {
  const image = texture.image as { width: number; height: number };
  return image.width / image.height;
}

/** A screenshot printed on aluminium, held 2.5 cm off the wall so it casts a thin shadow. */
function ShotPrint({ texture, x }: { texture: Texture; x: number }) {
  const width = SHOT_HEIGHT * aspectOf(texture);
  return (
    <group position-x={x}>
      <mesh position-z={0.025} castShadow receiveShadow>
        <boxGeometry args={[width, SHOT_HEIGHT, 0.004]} />
        <meshStandardMaterial color="#f2f2f0" roughness={0.5} />
      </mesh>
      <mesh position-z={0.0275}>
        <planeGeometry args={[width, SHOT_HEIGHT]} />
        <meshStandardMaterial map={texture} roughness={0.38} />
      </mesh>
    </group>
  );
}

/**
 * Legalware, the featured work, on the far wall: its logo, a screen looping
 * the product video, and two screenshots printed large on either side.
 */
export function FeaturedWall({ piece, poster, logo, shots, label, onSelect }: Props) {
  const cursor = usePointerCursor();
  const video = useLoopingVideo("/legalware/legalware-loop.mp4");
  const { width, height } = piece;
  const leftWidth = SHOT_HEIGHT * aspectOf(shots[0]);
  const rightWidth = SHOT_HEIGHT * aspectOf(shots[1]);
  const leftX = -(width / 2 + GAP + leftWidth / 2);
  const rightX = width / 2 + GAP + rightWidth / 2;
  const logoY = height / 2 + 0.4;
  const cy = piece.center[1];
  const labelAt: Vec3 = [rightX + rightWidth / 2 + 0.16 + LABEL_SIZE.width / 2, 1.28 - cy, 0];
  const spots = useMemo(() => {
    const [x, y, z] = piece.center;
    // The far wall faces +z, so its own x is the room's x.
    return [leftX, rightX, 0].map((dx, i) => {
      const to: Vec3 = [x + dx, y + (i === 2 ? logoY : 0), z];
      return { to, from: spotFor(to, piece.rotationY).from };
    });
  }, [piece, leftX, rightX, logoY]);

  function handleClick(event: ThreeEvent<MouseEvent>) {
    event.stopPropagation();
    onSelect(piece.id);
  }

  return (
    <>
      <group position={piece.center} rotation-y={piece.rotationY} onClick={handleClick} {...cursor}>
        <mesh position-z={SCREEN_DEPTH / 2 + 0.01} castShadow>
          <boxGeometry args={[width + BEZEL * 2, height + BEZEL * 2, SCREEN_DEPTH]} />
          <meshStandardMaterial color="#0c0c0d" roughness={0.28} metalness={0.3} />
        </mesh>
        <mesh position-z={SCREEN_DEPTH + 0.0105}>
          <planeGeometry args={[width, height]} />
          <meshBasicMaterial map={video ?? poster} toneMapped={false} />
        </mesh>
        <mesh position={[0, logoY, 0.003]}>
          <planeGeometry args={[LOGO_WIDTH, LOGO_WIDTH / aspectOf(logo)]} />
          <meshStandardMaterial map={logo} transparent roughness={0.9} depthWrite={false} />
        </mesh>
        <ShotPrint texture={shots[0]} x={leftX} />
        <ShotPrint texture={shots[1]} x={rightX} />
        <WallLabel texture={label} position={labelAt} />
      </group>
      {/* The screenshots are mostly white, so they need less light than the logo. */}
      {spots.map(({ from, to }, i) => (
        <ArtSpot key={to.join()} from={from} to={to} radius={0.8} intensity={i === 2 ? 28 : 16} />
      ))}
    </>
  );
}

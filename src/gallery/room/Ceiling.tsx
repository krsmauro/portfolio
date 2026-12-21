import { useEffect, useMemo } from "react";
import { BackSide, Path, Shape, ShapeGeometry } from "three";
import { LAYLIGHT, ROOM, TRACKS } from "../logic/room";

type Props = { color: string };

const { width, depth, height } = ROOM;

const TRACK_COLOR = "#121212";

function ceilingGeometry() {
  const outline = new Shape();
  outline.moveTo(-width / 2, -depth / 2);
  outline.lineTo(width / 2, -depth / 2);
  outline.lineTo(width / 2, depth / 2);
  outline.lineTo(-width / 2, depth / 2);
  outline.closePath();
  const hole = new Path();
  const hw = LAYLIGHT.width / 2;
  const hd = LAYLIGHT.depth / 2;
  hole.moveTo(-hw, LAYLIGHT.z - hd);
  hole.lineTo(-hw, LAYLIGHT.z + hd);
  hole.lineTo(hw, LAYLIGHT.z + hd);
  hole.lineTo(hw, LAYLIGHT.z - hd);
  hole.closePath();
  outline.holes.push(hole);
  return new ShapeGeometry(outline);
}

/** A plaster ceiling with a recessed daylight panel and black lighting tracks. */
export function Ceiling({ color }: Props) {
  const geometry = useMemo(ceilingGeometry, []);
  useEffect(() => () => geometry.dispose(), [geometry]);
  const trackY = height - TRACKS.drop;

  return (
    <group>
      {/* Drawn flat in x and y; turning it to face down maps y onto z. */}
      {/* A little glow stands in for the light the pale floor and walls bounce up. */}
      <mesh geometry={geometry} position-y={height} rotation-x={Math.PI / 2}>
        <meshStandardMaterial color={color} roughness={0.95} emissive={color} emissiveIntensity={0.14} />
      </mesh>
      <mesh position={[0, height + LAYLIGHT.well / 2, LAYLIGHT.z]}>
        <boxGeometry args={[LAYLIGHT.width, LAYLIGHT.well, LAYLIGHT.depth]} />
        <meshStandardMaterial color={color} roughness={0.9} side={BackSide} />
      </mesh>
      <mesh position={[0, height + LAYLIGHT.well - 0.01, LAYLIGHT.z]} rotation-x={Math.PI / 2}>
        <planeGeometry args={[LAYLIGHT.width, LAYLIGHT.depth]} />
        <meshBasicMaterial color="#fffaf0" toneMapped={false} />
      </mesh>
      {[-TRACKS.sideX, TRACKS.sideX].map((x) => (
        <mesh key={x} position={[x, trackY, 0]}>
          <boxGeometry args={[0.035, 0.03, depth - 1]} />
          <meshStandardMaterial color={TRACK_COLOR} roughness={0.5} metalness={0.4} />
        </mesh>
      ))}
      <mesh position={[0, trackY, TRACKS.northZ]}>
        <boxGeometry args={[TRACKS.sideX * 2, 0.03, 0.035]} />
        <meshStandardMaterial color={TRACK_COLOR} roughness={0.5} metalness={0.4} />
      </mesh>
    </group>
  );
}

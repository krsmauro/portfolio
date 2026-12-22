import { useEffect, useMemo } from "react";
import { BackSide, DoubleSide, LatheGeometry, Vector2 } from "three";
import { OCULUS, ROOM, TRACK } from "../logic/room";

type Props = { color: string };

const { radius, height } = ROOM;
const TRACK_SIZE = { width: 0.035, height: 0.03 };

/** The lighting track: a black channel, square in section, running round the room. */
function trackGeometry() {
  const inner = TRACK.radius - TRACK_SIZE.width / 2;
  const outer = TRACK.radius + TRACK_SIZE.width / 2;
  const top = height - TRACK.drop;
  const bottom = top - TRACK_SIZE.height;
  const section = [[inner, bottom], [outer, bottom], [outer, top], [inner, top], [inner, bottom]];
  return new LatheGeometry(section.map(([x, y]) => new Vector2(x, y)), 160);
}

/** A flat plaster ceiling with a round skylight, an oculus, over the middle of the room, and the ring track. */
export function Ceiling({ color }: Props) {
  const track = useMemo(trackGeometry, []);
  useEffect(() => () => track.dispose(), [track]);

  return (
    <group>
      {/* Turned to face down. A little glow stands in for the light the pale floor and walls bounce up. */}
      <mesh position-y={height} rotation-x={Math.PI / 2}>
        <ringGeometry args={[OCULUS.radius, radius + 0.01, 160, 1]} />
        <meshStandardMaterial color={color} roughness={0.95} emissive={color} emissiveIntensity={0.32} dithering />
      </mesh>
      {/* The oculus's deep plaster reveal, and the frosted glass at its top. */}
      <mesh position-y={height + OCULUS.well / 2}>
        <cylinderGeometry args={[OCULUS.radius, OCULUS.radius, OCULUS.well, 96, 1, true]} />
        <meshStandardMaterial color={color} roughness={0.9} emissive={color} emissiveIntensity={0.3} side={BackSide} />
      </mesh>
      <mesh position-y={height + OCULUS.well - 0.005} rotation-x={Math.PI / 2}>
        <circleGeometry args={[OCULUS.radius, 96]} />
        <meshBasicMaterial color="#fffaf0" toneMapped={false} />
      </mesh>
      <mesh geometry={track}>
        <meshStandardMaterial color="#121212" roughness={0.5} metalness={0.4} side={DoubleSide} />
      </mesh>
    </group>
  );
}

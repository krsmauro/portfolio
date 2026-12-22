import { Environment, Lightformer } from "@react-three/drei";
import { OCULUS, ROOM } from "../logic/room";

type Props = { isLowPower: boolean };

const WARM_WHITE = "#fff4e2";
const BOUNCE = "#efe6d8";
/** High and a little toward the door, so shadows fall ahead of a visitor walking in. */
const SUN: [number, number, number] = [0.6, 10, 6];
const SHADOW_REACH = ROOM.radius + 1.5;
/** The wall, seen from the middle in four directions, as soft glowing panels. */
const WALL_ANGLES = [0, Math.PI / 2, Math.PI, -Math.PI / 2];

/**
 * The room's soft light, as a real gallery gets it: daylight through the
 * oculus, bounced off pale walls. The environment map is built once from
 * glowing shapes, so nothing downloads. One high, slanted light casts the
 * soft shadows; the spotlights on the works are in ArtSpot.
 */
export function Lighting({ isLowPower }: Props) {
  const shadowSize = isLowPower ? 1024 : 2048;
  const wallWidth = ROOM.radius * 1.4;
  return (
    <>
      <Environment resolution={isLowPower ? 64 : 128} frames={1} environmentIntensity={0.6}>
        <Lightformer
          form="circle"
          intensity={6}
          color={WARM_WHITE}
          position={[0, ROOM.height + OCULUS.well, 0]}
          rotation-x={Math.PI / 2}
          scale={OCULUS.radius}
        />
        {WALL_ANGLES.map((angle) => (
          <Lightformer
            key={angle}
            form="rect"
            intensity={angle === Math.PI ? 0.5 : 0.8}
            color={BOUNCE}
            position={[ROOM.radius * Math.sin(angle), ROOM.height / 2, ROOM.radius * Math.cos(angle)]}
            rotation-y={angle + Math.PI}
            scale={[wallWidth, ROOM.height, 1]}
          />
        ))}
        <Lightformer form="circle" intensity={0.8} color="#d8cbbb" position={[0, 0, 0]} rotation-x={-Math.PI / 2} scale={ROOM.radius} />
      </Environment>
      <hemisphereLight args={["#fff8ee", "#c9b8a4", 0.4]} />
      <directionalLight
        castShadow
        color={WARM_WHITE}
        intensity={3}
        position={SUN}
        shadow-mapSize={[shadowSize, shadowSize]}
        shadow-camera-left={-SHADOW_REACH}
        shadow-camera-right={SHADOW_REACH}
        shadow-camera-top={SHADOW_REACH}
        shadow-camera-bottom={-SHADOW_REACH}
        shadow-camera-near={1}
        shadow-camera-far={22}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
        shadow-radius={8}
      />
    </>
  );
}

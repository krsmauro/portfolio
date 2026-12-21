import { Environment, Lightformer } from "@react-three/drei";
import { LAYLIGHT, ROOM } from "../logic/room";

type Props = { isLowPower: boolean };

const WARM_WHITE = "#fff4e2";
const HALF = ROOM.depth / 2;
/** High and a little toward the door, so shadows fall ahead of a visitor walking in. */
const SUN: [number, number, number] = [0.6, 10, 6];

/**
 * The room's soft light, as a real gallery gets it: daylight through the
 * ceiling panel, bounced off pale walls. The environment map is built once
 * from glowing shapes, so nothing downloads. One high, slanted light casts
 * the soft shadows; the spotlights on the works are in ArtSpot.
 */
export function Lighting({ isLowPower }: Props) {
  const shadowSize = isLowPower ? 1024 : 2048;
  return (
    <>
      <Environment resolution={isLowPower ? 64 : 128} frames={1} environmentIntensity={0.6}>
        <Lightformer
          form="rect"
          intensity={4}
          color={WARM_WHITE}
          position={[0, ROOM.height, LAYLIGHT.z]}
          rotation-x={Math.PI / 2}
          scale={[LAYLIGHT.width, LAYLIGHT.depth, 1]}
        />
        {[-1, 1].map((side) => (
          <Lightformer
            key={side}
            form="rect"
            intensity={0.8}
            color="#efe6d8"
            position={[side * (ROOM.width / 2), ROOM.height / 2, 0]}
            rotation-y={(-side * Math.PI) / 2}
            scale={[ROOM.depth, ROOM.height, 1]}
          />
        ))}
        <Lightformer form="rect" intensity={0.4} color="#efe6d8" position={[0, ROOM.height / 2, -HALF]} scale={[ROOM.width, ROOM.height, 1]} />
        <Lightformer form="rect" intensity={0.8} color="#d8cbbb" position={[0, 0, 0]} rotation-x={-Math.PI / 2} scale={[ROOM.width, ROOM.depth, 1]} />
      </Environment>
      <hemisphereLight args={["#fff8ee", "#c9b8a4", 0.4]} />
      <directionalLight
        castShadow
        color={WARM_WHITE}
        intensity={3}
        position={SUN}
        shadow-mapSize={[shadowSize, shadowSize]}
        shadow-camera-left={-ROOM.width / 2 - 1}
        shadow-camera-right={ROOM.width / 2 + 1}
        shadow-camera-top={HALF + 2}
        shadow-camera-bottom={-HALF - 2}
        shadow-camera-near={1}
        shadow-camera-far={22}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
        shadow-radius={8}
      />
    </>
  );
}

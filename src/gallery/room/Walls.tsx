import { useEffect, useMemo } from "react";
import { BackSide, DoubleSide } from "three";
import { DOOR, ROOM } from "../logic/room";
import { shadeMapTexture } from "../textures/shadeMap";
import type { SurfaceTextures } from "./useSurfaceTextures";
import { curvedWallGeometry, type WallBand } from "./wallGeometry";

type Props = {
  textures: SurfaceTextures;
  color: string;
};

const { radius, height } = ROOM;
const PLASTER_TILE = 3.2;
const SKIRTING = { height: 0.075, depth: 0.014 };
/** Half the angle the doorway takes out of the wall. */
const DOOR_HALF = DOOR.width / 2 / radius;

const BANDS: WallBand[] = [
  // All the way round but the doorway; theta 0 is the door.
  { radius, from: 0, to: height, thetaStart: DOOR_HALF, thetaLength: Math.PI * 2 - DOOR_HALF * 2 },
  // The lintel over the doorway.
  { radius, from: DOOR.height, to: height, thetaStart: -DOOR_HALF, thetaLength: DOOR_HALF * 2 },
];

const SKIRTING_BAND: WallBand = { ...BANDS[0], radius: radius - SKIRTING.depth, from: 0, to: SKIRTING.height };

/** The round plastered wall, with its doorway, a skirting board and a little shade along floor and ceiling. */
export function Walls({ textures, color }: Props) {
  const geometries = useMemo(() => BANDS.map((band) => curvedWallGeometry(band, height, PLASTER_TILE)), []);
  const skirting = useMemo(() => curvedWallGeometry(SKIRTING_BAND, height, PLASTER_TILE), []);
  // A round wall has no corners, so the shade only changes with height: a narrow map is enough.
  const shade = useMemo(() => {
    const texture = shadeMapTexture(1, height, false);
    texture.channel = 1;
    return texture;
  }, []);
  useEffect(
    () => () => {
      for (const geometry of [...geometries, skirting]) geometry.dispose();
      shade.dispose();
    },
    [geometries, skirting, shade],
  );

  return (
    <>
      {geometries.map((geometry) => (
        <mesh key={geometry.uuid} geometry={geometry} receiveShadow>
          <meshStandardMaterial
            color={color}
            normalMap={textures.wallNormal}
            normalScale={[0.03, 0.03]}
            roughness={0.92}
            aoMap={shade}
            side={BackSide}
            // The wide, smooth gradients of a curved wall band visibly in 8-bit color without it.
            dithering
          />
        </mesh>
      ))}
      <mesh geometry={skirting} receiveShadow>
        <meshStandardMaterial color={color} roughness={0.45} side={BackSide} />
      </mesh>
      {/* The skirting's top edge. A ring's theta 0 points east, where the wall's angle is π/2. */}
      <mesh position-y={SKIRTING.height} rotation-x={-Math.PI / 2}>
        <ringGeometry args={[radius - SKIRTING.depth, radius, 160, 1, DOOR_HALF - Math.PI / 2, Math.PI * 2 - DOOR_HALF * 2]} />
        <meshStandardMaterial color={color} roughness={0.45} side={DoubleSide} />
      </mesh>
    </>
  );
}

import { useLayoutEffect, useMemo, useRef } from "react";
import { DoubleSide, type Group, Object3D, type SpotLight, Vector3 } from "three";
import { useGlow } from "../motion/useHoverMotion";
import type { Vec3 } from "../logic/types";

type Props = {
  /** Where the fixture hangs, under its track. */
  from: Vec3;
  /** The middle of what it lights. */
  to: Vec3;
  /** Half the size of what it lights, in meters; sets the beam's width. */
  radius: number;
  intensity?: number;
  /** Brighter while its work has the pointer or focus. */
  isLit?: boolean;
};

const SPOT_COLOR = "#ffeed6";
const CAN = { radius: 0.042, length: 0.17 };

/**
 * A track spotlight, as galleries use: a black can on a short stem, aimed at
 * one work, with a soft-edged warm beam. No shadow, which keeps it cheap.
 */
export function ArtSpot({ from, to, radius, intensity = 30, isLit = false }: Props) {
  const can = useRef<Group>(null);
  const light = useRef<SpotLight>(null);
  useGlow(light, intensity, isLit);
  const target = useMemo(() => {
    const object = new Object3D();
    object.position.set(...to);
    return object;
  }, [to]);
  const distance = useMemo(() => new Vector3(...from).distanceTo(new Vector3(...to)), [from, to]);
  const angle = Math.min(0.8, Math.atan((radius * 1.35) / distance));

  useLayoutEffect(() => {
    can.current?.lookAt(new Vector3(...to));
  }, [to]);

  return (
    <>
      <group position={from}>
        <mesh position-y={0.05}>
          <cylinderGeometry args={[0.01, 0.01, 0.1, 8]} />
          <meshStandardMaterial color="#141414" roughness={0.5} metalness={0.5} />
        </mesh>
        <group ref={can}>
          {/* The can points along its local z, toward the work. */}
          <mesh rotation-x={Math.PI / 2}>
            <cylinderGeometry args={[CAN.radius, CAN.radius * 0.9, CAN.length, 20, 1, true]} />
            <meshStandardMaterial color="#141414" roughness={0.45} metalness={0.5} side={DoubleSide} />
          </mesh>
          <mesh position-z={CAN.length / 2 - 0.02}>
            <circleGeometry args={[CAN.radius * 0.8, 20]} />
            <meshBasicMaterial color="#fff6e6" toneMapped={false} />
          </mesh>
        </group>
      </group>
      <primitive object={target} />
      <spotLight
        ref={light}
        position={from}
        target={target}
        color={SPOT_COLOR}
        intensity={intensity}
        angle={angle}
        penumbra={0.65}
        distance={distance * 2}
        decay={2}
      />
    </>
  );
}

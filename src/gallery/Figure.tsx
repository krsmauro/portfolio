import { useFrame } from "@react-three/fiber";
import { useRef, type Ref, type RefObject } from "react";
import type { Group } from "three";
import type { Walker } from "./logic/types";
import type { Theme } from "./theme";

type Props = {
  walker: RefObject<Walker>;
  theme: Theme;
  /** Hidden while the camera looks at a work, so the figure never blocks it. */
  isHidden: boolean;
};

type LimbProps = {
  ref: Ref<Group>;
  position: [number, number, number];
  length: number;
  radius: number;
  color: string;
};

/** An arm or a leg that swings from its top end. */
function Limb({ ref, position, length, radius, color }: LimbProps) {
  return (
    <group ref={ref} position={position}>
      <mesh position-y={-length / 2 - radius}>
        <capsuleGeometry args={[radius, length, 4, 12]} />
        <meshLambertMaterial color={color} />
      </mesh>
    </group>
  );
}

const STRIDE_SPEED = 9;
const STRIDE_ANGLE = 0.55;

/** Eases a limb toward an angle, so it settles when the figure stops. */
function swingTo(limb: RefObject<Group | null>, angle: number, ease: number) {
  const group = limb.current;
  if (group) group.rotation.x += (angle - group.rotation.x) * ease;
}

/** A painter made of simple shapes: ink overalls, a wooden head, an ember beret. */
export function Figure({ walker, theme, isHidden }: Props) {
  const body = useRef<Group>(null);
  const leftLeg = useRef<Group>(null);
  const rightLeg = useRef<Group>(null);
  const leftArm = useRef<Group>(null);
  const rightArm = useRef<Group>(null);

  useFrame(({ clock }, delta) => {
    const w = walker.current;
    if (!body.current) return;
    body.current.position.set(w.position.x, 0, w.position.z);
    body.current.rotation.y = w.heading;
    const swing = w.speed > 0 ? Math.sin(clock.elapsedTime * STRIDE_SPEED) * STRIDE_ANGLE : 0;
    const ease = Math.min(1, delta * 12);
    swingTo(leftLeg, swing, ease);
    swingTo(rightArm, swing, ease);
    swingTo(rightLeg, -swing, ease);
    swingTo(leftArm, -swing, ease);
  });

  return (
    <group ref={body} visible={!isHidden}>
      <Limb ref={leftLeg} position={[-0.11, 0.86, 0]} length={0.6} radius={0.085} color={theme.ink} />
      <Limb ref={rightLeg} position={[0.11, 0.86, 0]} length={0.6} radius={0.085} color={theme.ink} />
      <mesh position-y={1.17}>
        <capsuleGeometry args={[0.2, 0.42, 4, 16]} />
        <meshLambertMaterial color={theme.ink} />
      </mesh>
      <Limb ref={leftArm} position={[-0.28, 1.43, 0]} length={0.46} radius={0.065} color={theme.ink} />
      <Limb ref={rightArm} position={[0.28, 1.43, 0]} length={0.46} radius={0.065} color={theme.ink} />
      <mesh position-y={1.68}>
        <sphereGeometry args={[0.15, 24, 16]} />
        <meshLambertMaterial color={theme.ochre} />
      </mesh>
      <mesh position={[0.02, 1.8, 0]} rotation-z={0.28}>
        <cylinderGeometry args={[0.17, 0.15, 0.05, 24]} />
        <meshLambertMaterial color={theme.ember} />
      </mesh>
      <mesh position-y={0.005} rotation-x={-Math.PI / 2}>
        <circleGeometry args={[0.42, 32]} />
        <meshBasicMaterial color="#000000" transparent opacity={0.22} depthWrite={false} />
      </mesh>
    </group>
  );
}

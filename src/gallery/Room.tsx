import type { ThreeEvent } from "@react-three/fiber";
import type { Texture } from "three";
import { BENCH, ROOM } from "./logic/room";
import type { Vec2 } from "./logic/types";
import type { Theme } from "./theme";
import { TITLE_SIZE } from "./textures/titleWall";

type Props = {
  theme: Theme;
  titleTexture: Texture;
  onFloorClick: (point: Vec2) => void;
};

const { width, depth, height } = ROOM;

// [position, rotation around y, wall length] for north, south, east, west.
const WALLS: [[number, number, number], number, number][] = [
  [[0, height / 2, -depth / 2], 0, width],
  [[0, height / 2, depth / 2], Math.PI, width],
  [[width / 2, height / 2, 0], -Math.PI / 2, depth],
  [[-width / 2, height / 2, 0], Math.PI / 2, depth],
];

/** Floor, walls, ceiling, the bench and the wall title. Clicking the floor walks there. */
export function Room({ theme, titleTexture, onFloorClick }: Props) {
  function handleFloorClick(event: ThreeEvent<MouseEvent>) {
    event.stopPropagation();
    onFloorClick({ x: event.point.x, z: event.point.z });
  }

  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} onClick={handleFloorClick}>
        <planeGeometry args={[width, depth]} />
        <meshLambertMaterial color={theme.floor} />
      </mesh>
      <mesh position-y={height} rotation-x={Math.PI / 2}>
        <planeGeometry args={[width, depth]} />
        <meshLambertMaterial color={theme.plaster} />
      </mesh>
      {WALLS.map(([position, rotationY, length]) => (
        <mesh key={`${position[0]},${position[2]}`} position={position} rotation-y={rotationY}>
          <planeGeometry args={[length, height]} />
          <meshLambertMaterial color={theme.wall} />
        </mesh>
      ))}
      <mesh position={[BENCH.x, BENCH.height / 2, BENCH.z]}>
        <boxGeometry args={[BENCH.halfX * 2, BENCH.height, BENCH.halfZ * 2]} />
        {/* Not ink: the figure is ink, and the two would merge on screen. */}
        <meshLambertMaterial color={theme.ridge} />
      </mesh>
      <mesh position={[0, 3.2, -depth / 2 + 0.02]}>
        <planeGeometry args={[TITLE_SIZE.width, TITLE_SIZE.height]} />
        <meshBasicMaterial map={titleTexture} transparent />
      </mesh>
    </group>
  );
}

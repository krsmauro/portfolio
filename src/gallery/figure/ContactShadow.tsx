import { useEffect, useMemo } from "react";
import { CanvasTexture } from "three";

const SIZE = 0.9;
const PX = 128;

function blobTexture(): CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = PX;
  canvas.height = PX;
  const pen = canvas.getContext("2d");
  if (!pen) throw new Error("No 2D canvas context");
  const gradient = pen.createRadialGradient(PX / 2, PX / 2, 0, PX / 2, PX / 2, PX / 2);
  gradient.addColorStop(0, "rgba(0,0,0,0.55)");
  gradient.addColorStop(0.45, "rgba(0,0,0,0.25)");
  gradient.addColorStop(1, "rgba(0,0,0,0)");
  pen.fillStyle = gradient;
  pen.fillRect(0, 0, PX, PX);
  return new CanvasTexture(canvas);
}

/**
 * The soft dark patch where feet meet the floor, which the room's diffuse
 * light makes and one shadow map can't. Moves with the figure.
 */
export function ContactShadow() {
  const texture = useMemo(blobTexture, []);
  useEffect(() => () => texture.dispose(), [texture]);
  return (
    <mesh rotation-x={-Math.PI / 2} position-y={0.003} renderOrder={1}>
      {/* Longer front to back, where the feet travel. */}
      <planeGeometry args={[SIZE * 0.75, SIZE]} />
      <meshBasicMaterial map={texture} transparent depthWrite={false} toneMapped={false} />
    </mesh>
  );
}

import { BoxGeometry, ExtrudeGeometry, Path, PlaneGeometry, Shape } from "three";

/** The share of the picture that wraps around each side of a stretched canvas. */
const EDGE = 0.012;

/**
 * A stretched canvas: a box whose front shows the picture and whose sides show
 * the picture's own outer strip, the way paint wraps around a real canvas.
 */
export function canvasGeometry(width: number, height: number, depth: number): BoxGeometry {
  const geometry = new BoxGeometry(width, height, depth);
  const uv = geometry.getAttribute("uv");
  // BoxGeometry faces, 4 vertices each: right, left, top, bottom, front, back.
  const squeeze: ((u: number, v: number) => [number, number])[] = [
    (u, v) => [1 - EDGE + u * EDGE, v],
    (u, v) => [u * EDGE, v],
    (u, v) => [u, 1 - EDGE + v * EDGE],
    (u, v) => [u, v * EDGE],
    (u, v) => [u, v],
    (u, v) => [u * EDGE, v],
  ];
  for (let i = 0; i < uv.count; i += 1) {
    const [u, v] = squeeze[Math.floor(i / 4)](uv.getX(i), uv.getY(i));
    uv.setXY(i, u, v);
  }
  return geometry;
}

/**
 * A picture frame's moulding: a rectangle with a rectangular opening, extruded
 * toward the room with slightly rounded edges. Its back sits at z = 0.
 */
export function frameGeometry(width: number, height: number, moulding: number, depth: number): ExtrudeGeometry {
  const outer = new Shape();
  outer.moveTo(-width / 2, -height / 2);
  outer.lineTo(width / 2, -height / 2);
  outer.lineTo(width / 2, height / 2);
  outer.lineTo(-width / 2, height / 2);
  outer.closePath();
  const iw = width / 2 - moulding;
  const ih = height / 2 - moulding;
  const opening = new Path();
  opening.moveTo(-iw, -ih);
  opening.lineTo(-iw, ih);
  opening.lineTo(iw, ih);
  opening.lineTo(iw, -ih);
  opening.closePath();
  outer.holes.push(opening);
  return new ExtrudeGeometry(outer, {
    depth: depth - 0.006,
    bevelEnabled: true,
    bevelThickness: 0.003,
    bevelSize: 0.003,
    bevelSegments: 2,
  });
}

/**
 * A panel width by height bent onto the inside of the round wall: flat
 * against the wall at every point, curving toward the room on both sides,
 * facing +z at its middle. Arc length along x is kept, so text isn't stretched.
 */
export function bentPlaneGeometry(width: number, height: number, radius: number): PlaneGeometry {
  const segments = Math.max(2, Math.ceil(width / 0.1));
  const geometry = new PlaneGeometry(width, height, segments, 1);
  const position = geometry.getAttribute("position");
  const normal = geometry.getAttribute("normal");
  for (let i = 0; i < position.count; i += 1) {
    const a = position.getX(i) / radius;
    position.setXYZ(i, radius * Math.sin(a), position.getY(i), radius * (1 - Math.cos(a)));
    normal.setXYZ(i, -Math.sin(a), 0, Math.cos(a));
  }
  return geometry;
}

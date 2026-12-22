import { CylinderGeometry, Float32BufferAttribute } from "three";

export type WallBand = {
  radius: number;
  /** The band's bottom and top, in meters from the floor. */
  from: number;
  to: number;
  /** Where around the room it starts and how far it runs, in radians (see ROOM). */
  thetaStart: number;
  thetaLength: number;
};

/**
 * A band of the round wall, to be seen from inside (draw it BackSide).
 * uv tiles once every tile meters, for the plaster maps; uv1 runs across the
 * band and up the whole wall height, for the shade map.
 */
export function curvedWallGeometry(band: WallBand, wallHeight: number, tile: number): CylinderGeometry {
  const { radius, from, to, thetaStart, thetaLength } = band;
  // About 25 cm per segment keeps the curve smooth to the eye.
  const segments = Math.max(8, Math.ceil((radius * thetaLength) / 0.25));
  const geometry = new CylinderGeometry(radius, radius, to - from, segments, 1, true, thetaStart, thetaLength);
  geometry.translate(0, (from + to) / 2, 0);
  const across = geometry.getAttribute("uv");
  const uv: number[] = [];
  const uv1: number[] = [];
  for (let i = 0; i < across.count; i += 1) {
    const u = across.getX(i);
    const y = from + across.getY(i) * (to - from);
    uv.push((u * thetaLength * radius) / tile, y / tile);
    uv1.push(u, y / wallHeight);
  }
  geometry.setAttribute("uv", new Float32BufferAttribute(uv, 2));
  geometry.setAttribute("uv1", new Float32BufferAttribute(uv1, 2));
  return geometry;
}

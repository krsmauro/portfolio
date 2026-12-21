import { BufferAttribute, Shape, ShapeGeometry } from "three";

/**
 * A flat wall, length by height meters, standing on y = 0 and centered on
 * x = 0, with an optional doorway cut into the middle of its bottom edge.
 * uv tiles once every tile meters, for the plaster maps; uv1 runs 0 to 1
 * across the whole wall, for its shade map.
 */
export function wallGeometry(length: number, height: number, tile: number, door?: { width: number; height: number }) {
  const half = length / 2;
  const shape = new Shape();
  shape.moveTo(-half, 0);
  if (door) {
    shape.lineTo(-door.width / 2, 0);
    shape.lineTo(-door.width / 2, door.height);
    shape.lineTo(door.width / 2, door.height);
    shape.lineTo(door.width / 2, 0);
  }
  shape.lineTo(half, 0);
  shape.lineTo(half, height);
  shape.lineTo(-half, height);
  shape.closePath();

  const geometry = new ShapeGeometry(shape);
  const position = geometry.getAttribute("position");
  const uv = new Float32Array(position.count * 2);
  const uv1 = new Float32Array(position.count * 2);
  for (let i = 0; i < position.count; i += 1) {
    const x = position.getX(i);
    const y = position.getY(i);
    uv[i * 2] = x / tile;
    uv[i * 2 + 1] = y / tile;
    uv1[i * 2] = (x + half) / length;
    uv1[i * 2 + 1] = y / height;
  }
  geometry.setAttribute("uv", new BufferAttribute(uv, 2));
  geometry.setAttribute("uv1", new BufferAttribute(uv1, 2));
  return geometry;
}

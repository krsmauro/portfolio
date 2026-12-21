const BASE_FOV = 50;
const MIN_HORIZONTAL_FOV = 45;
const MAX_FOV = 85;

const toRadians = (degrees: number) => (degrees * Math.PI) / 180;
const toDegrees = (radians: number) => (radians * 180) / Math.PI;

/**
 * The camera's vertical field of view, in degrees, for a screen of this
 * width / height. A tall phone screen gets a wider view, so the room still
 * shows at least 45 degrees across instead of a sliver behind the figure.
 */
export function fovFor(aspect: number): number {
  const keepsWidth = toDegrees(2 * Math.atan(Math.tan(toRadians(MIN_HORIZONTAL_FOV) / 2) / aspect));
  return Math.min(MAX_FOV, Math.max(BASE_FOV, keepsWidth));
}


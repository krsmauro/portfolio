import { LatheGeometry, SphereGeometry, Vector2 } from "three";

const SEGMENTS = 24;

/** Turns a side profile, listed bottom to top as [radius, height] pairs, into a turned wooden part. */
function turned(profile: [number, number][]): LatheGeometry {
  return new LatheGeometry(
    profile.map(([r, y]) => new Vector2(r, y)),
    SEGMENTS,
  );
}

/**
 * A limb segment that hangs down from its joint: rounded at both ends,
 * tapering from top to bottom, with an optional swell (a calf, a forearm).
 */
function limb(length: number, top: number, bottom: number, swellAt = 0.5, swell = 0): LatheGeometry {
  const points: [number, number][] = [[0, -length]];
  for (let i = 1; i <= 4; i += 1) {
    const a = (i / 4) * (Math.PI / 2);
    points.push([bottom * Math.sin(a), -length + bottom * (1 - Math.cos(a))]);
  }
  const start = -length + bottom;
  const end = -top;
  for (let i = 1; i < 10; i += 1) {
    const t = i / 10;
    const bump = swell * Math.exp(-(((t - swellAt) / 0.28) ** 2));
    points.push([bottom + (top - bottom) * t + bump, start + (end - start) * t]);
  }
  for (let i = 0; i <= 4; i += 1) {
    const a = (i / 4) * (Math.PI / 2);
    points.push([top * Math.cos(a), -top + top * Math.sin(a)]);
  }
  return turned(points);
}

/** Every part of the mannequin, built once and shared. Lengths in meters. */
export function mannequinShapes() {
  return {
    thigh: limb(0.4, 0.068, 0.046, 0.35, 0.006),
    shin: limb(0.39, 0.045, 0.032, 0.72, 0.012),
    upperArm: limb(0.255, 0.04, 0.031, 0.4, 0.003),
    forearm: limb(0.225, 0.032, 0.024, 0.75, 0.006),
    pelvis: turned([
      [0, -0.06], [0.07, -0.055], [0.125, -0.03], [0.155, 0.01], [0.15, 0.06], [0.125, 0.1], [0.1, 0.12], [0, 0.125],
    ]),
    chest: turned([
      [0, 0], [0.1, 0.005], [0.12, 0.06], [0.155, 0.15], [0.17, 0.24], [0.16, 0.3], [0.125, 0.35], [0.07, 0.385], [0, 0.395],
    ]),
    head: turned([
      [0, 0], [0.045, 0.012], [0.072, 0.05], [0.088, 0.1], [0.094, 0.14], [0.09, 0.18], [0.074, 0.215], [0.045, 0.238], [0, 0.246],
    ]),
    neck: limb(0.085, 0.032, 0.036),
    joint: new SphereGeometry(1, 20, 14),
  };
}

export type MannequinShapes = ReturnType<typeof mannequinShapes>;

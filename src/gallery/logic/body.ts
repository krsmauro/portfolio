/**
 * The wooden mannequin's proportions, in meters: 1.77 m tall, about eight
 * heads, like an artist's posing figure. Legs are measured joint to joint.
 */
export const BODY = {
  thigh: 0.44,
  shin: 0.43,
  /** Height of the ankle joint above the floor when the foot is flat. */
  ankleHeight: 0.075,
  /** From the ankle back to the heel, and forward to the toe tip, along the sole. */
  heel: 0.055,
  toe: 0.165,
  /** Hip joints sit this far left and right of the middle. */
  hipSpread: 0.09,
  /** Hip height when standing at ease, knees just unlocked. */
  standingHip: 0.935,
  waist: 0.12,
  chest: 0.4,
  shoulderSpread: 0.2,
  /** Shoulder joints, measured up from the bottom of the chest. */
  shoulderHeight: 0.31,
  upperArm: 0.29,
  forearm: 0.26,
  neck: 0.08,
} as const;

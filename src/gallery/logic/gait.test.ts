import { describe, expect, it } from "vitest";
import { BODY } from "./body";
import { footAt, STANCE, STRIDE } from "./footPath";
import { blendPose, idlePose, walkPose } from "./gait";
import { ankleOf, solveLeg } from "./legIk";

const samples = Array.from({ length: 200 }, (_, i) => i / 200);

describe("footAt", () => {
  it("lands the heel with the toes up and leaves on the toes", () => {
    expect(footAt(0).pitch).toBeGreaterThan(0.1);
    expect(footAt(STANCE - 0.001).pitch).toBeLessThan(-0.4);
  });

  it("keeps the foot flat on the floor in the middle of the stance", () => {
    const mid = footAt(STANCE * 0.4);
    expect(mid.pitch).toBe(0);
    expect(mid.height).toBe(BODY.ankleHeight);
  });

  it("moves the flat foot back exactly as fast as the body moves forward, so it never slides", () => {
    const a = footAt(STANCE * 0.3);
    const b = footAt(STANCE * 0.5);
    // 0.2 of the stance is 0.2 * STANCE of the cycle, in which the body moves that share of STRIDE.
    expect(a.forward - b.forward).toBeCloseTo(STRIDE * STANCE * 0.2);
  });

  it("never puts a foot through the floor, and lifts it to clear the floor in the swing", () => {
    for (const p of samples) expect(footAt(p).height).toBeGreaterThanOrEqual(BODY.ankleHeight - 1e-9);
    expect(footAt(STANCE + (1 - STANCE) / 2).height).toBeGreaterThan(BODY.ankleHeight + 0.05);
  });

  it("joins the end of the swing to the next heel strike without a jump", () => {
    const end = footAt(0.9999);
    const start = footAt(0);
    expect(end.forward).toBeCloseTo(start.forward, 2);
    expect(end.height).toBeCloseTo(start.height, 2);
  });
});

describe("walkPose", () => {
  it("moves the right side like the left, half a cycle later", () => {
    const left = walkPose(0.1).left;
    const right = walkPose(0.6).right;
    expect(right.forward).toBeCloseTo(left.forward);
    expect(right.height).toBeCloseTo(left.height);
    expect(right.pitch).toBeCloseTo(left.pitch);
  });

  it("drops the hips at each heel strike and raises them between", () => {
    expect(walkPose(0).pelvisHeight).toBeLessThan(walkPose(0.25).pelvisHeight - 0.04);
    expect(walkPose(0.5).pelvisHeight).toBeCloseTo(walkPose(0).pelvisHeight);
  });

  it("swings each arm against the leg on its side", () => {
    const pose = walkPose(0);
    expect(pose.left.forward).toBeGreaterThan(0);
    expect(pose.leftArm.swing).toBeLessThan(0);
    expect(pose.rightArm.swing).toBeGreaterThan(0);
  });

  it("keeps the planted foot within a centimeter of where the leg can reach", () => {
    for (const p of samples) {
      const pose = walkPose(p);
      for (const [foot, legPhase] of [[pose.left, p], [pose.right, (p + 0.5) % 1]] as const) {
        if (legPhase >= STANCE) continue;
        const ankle = ankleOf(solveLeg(pose.pelvisHeight, foot));
        expect(Math.abs(pose.pelvisHeight + ankle.up - foot.height)).toBeLessThan(0.01);
      }
    }
  });
});

describe("blendPose", () => {
  it("gives the first pose at 0, the second at 1 and the middle at 0.5", () => {
    const idle = idlePose(1.3);
    const walk = walkPose(0.2);
    expect(blendPose(idle, walk, 0)).toEqual(idle);
    expect(blendPose(idle, walk, 1).left.forward).toBeCloseTo(walk.left.forward);
    expect(blendPose(idle, walk, 0.5).pelvisHeight).toBeCloseTo((idle.pelvisHeight + walk.pelvisHeight) / 2);
  });

  it("stands with both feet flat on the floor when idle", () => {
    const idle = idlePose(4.2);
    for (const foot of [idle.left, idle.right]) {
      expect(foot.pitch).toBe(0);
      const ankle = ankleOf(solveLeg(idle.pelvisHeight, foot));
      expect(idle.pelvisHeight + ankle.up).toBeCloseTo(BODY.ankleHeight, 3);
    }
  });
});

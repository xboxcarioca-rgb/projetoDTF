import { describe, expect, it } from "vitest";
import { effectDuration, samplePose, stepZoom, videoDuration, zoomAmount, ZOOM_MAX, ZOOM_MIN, type ShirtData } from "./shirt-data";

const data: ShirtData = {
  vertexCount: 1, index: new Uint16Array(), frameCount: 2, fps: 1,
  frames: new Int16Array([-32767, -32767, -32767, 32767, 32767, 32767]),
  min: [0, 0, 0], max: [2, 2, 2],
};

describe("animated shirt motion", () => {
  it("walks by blending between baked poses and loops back to the first", () => {
    expect(Array.from(samplePose(data, 0.5, new Float32Array(3))).map(v => +v.toFixed(3))).toEqual([1, 1, 1]);
    expect(Array.from(samplePose(data, 2, new Float32Array(3))).map(v => +v.toFixed(3))).toEqual([0, 0, 0]);
  });
  it("slow zoom lasts two walking loops and returns to the full shirt", () => {
    expect(effectDuration("zoom", 5)).toBe(10);
    expect(effectDuration("walk", 5)).toBe(5);
    expect(zoomAmount(0, 10)).toBeCloseTo(0);
    expect(zoomAmount(5, 10)).toBeCloseTo(1);
    expect(zoomAmount(10, 10)).toBeCloseTo(0);
  });
  it("records at least ten seconds of video", () => {
    expect(videoDuration("walk", 5)).toBe(10);
    expect(videoDuration("zoom", 5)).toBe(10);
    expect(videoDuration("walk", 12)).toBe(12);
  });
  it("plus and minus zoom stay within limits", () => {
    expect(stepZoom(1, 1)).toBe(1.25);
    expect(stepZoom(ZOOM_MAX, 1)).toBe(ZOOM_MAX);
    expect(stepZoom(ZOOM_MIN, -1)).toBe(ZOOM_MIN);
  });
});

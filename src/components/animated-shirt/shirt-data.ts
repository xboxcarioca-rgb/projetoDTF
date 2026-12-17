// Compact walking-shirt format: "SHW1" + Float32 header
// [vertexCount, indexCount, frameCount, fps, minX, minY, minZ, maxX, maxY, maxZ]
// + Uint16 indices + Int16 quantized positions for every frame (seamless loop).
export type ShirtData = {
  vertexCount: number;
  index: Uint16Array;
  frames: Int16Array;
  frameCount: number;
  fps: number;
  min: [number, number, number];
  max: [number, number, number];
};

export type ShirtEffect = "walk" | "zoom";

export function parseShirtData(buffer: ArrayBuffer): ShirtData {
  const magic = new TextDecoder().decode(new Uint8Array(buffer, 0, 4));
  if (magic !== "SHW1") throw new Error("Formato de camisa inválido");
  const h = new Float32Array(buffer, 4, 10);
  const vertexCount = h[0], indexCount = h[1], frameCount = h[2];
  const indexOffset = 4 + 40;
  const index = new Uint16Array(buffer, indexOffset, indexCount);
  const framesOffset = indexOffset + indexCount * 2;
  const frames = new Int16Array(buffer, framesOffset, frameCount * vertexCount * 3);
  return { vertexCount, index, frames, frameCount, fps: h[3], min: [h[4], h[5], h[6]], max: [h[7], h[8], h[9]] };
}

export function loopDuration(data: Pick<ShirtData, "frameCount" | "fps">) {
  return data.frameCount / data.fps;
}

/** The slow zoom spans two walking loops so the move feels gentle. */
export function effectDuration(effect: ShirtEffect, loop: number) {
  return effect === "zoom" ? loop * 2 : loop;
}

/** Every exported clip is at least this long; the walk cycle simply repeats. */
export const MIN_VIDEO_SECONDS = 10;

/** Seconds of video to record for the chosen effect, never under MIN_VIDEO_SECONDS. */
export function videoDuration(effect: ShirtEffect, loop: number) {
  return Math.max(effectDuration(effect, loop), MIN_VIDEO_SECONDS);
}

/** 0 → 1 → 0 over one effect cycle, eased at both ends. */
export function zoomAmount(time: number, cycle: number) {
  if (cycle <= 0) return 0;
  return 0.5 - 0.5 * Math.cos((2 * Math.PI * (((time % cycle) + cycle) % cycle)) / cycle);
}

export const ZOOM_MIN = 0.7;
export const ZOOM_MAX = 2.2;
export const ZOOM_STEP = 0.25;
export function stepZoom(zoom: number, direction: 1 | -1) {
  return Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, Math.round((zoom + direction * ZOOM_STEP) * 100) / 100));
}

/** Writes the interpolated pose at `time` (seconds, looping) into `out`. */
export function samplePose(data: ShirtData, time: number, out: Float32Array) {
  const { frames, frameCount, vertexCount, min, max } = data;
  const f = ((((time * data.fps) % frameCount) + frameCount) % frameCount);
  const i0 = Math.floor(f), i1 = (i0 + 1) % frameCount, w = f - i0;
  const a = i0 * vertexCount * 3, b = i1 * vertexCount * 3;
  const s0 = (max[0] - min[0]) / 65534, s1 = (max[1] - min[1]) / 65534, s2 = (max[2] - min[2]) / 65534;
  const o0 = min[0] + 32767 * s0, o1 = min[1] + 32767 * s1, o2 = min[2] + 32767 * s2;
  for (let i = 0; i < vertexCount * 3; i += 3) {
    out[i] = (frames[a + i] + (frames[b + i] - frames[a + i]) * w) * s0 + o0;
    out[i + 1] = (frames[a + i + 1] + (frames[b + i + 1] - frames[a + i + 1]) * w) * s1 + o1;
    out[i + 2] = (frames[a + i + 2] + (frames[b + i + 2] - frames[a + i + 2]) * w) * s2 + o2;
  }
  return out;
}

export function supportedVideoType(isSupported: (type: string) => boolean) {
  return ["video/mp4;codecs=avc1.640033", "video/mp4;codecs=avc1.4D0033", "video/mp4;codecs=avc1.42E01E", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm", "video/mp4"].find(isSupported) ?? null;
}

export function videoFilename(mime: string) {
  return `DTFLEXPRO-camisa-animada.${mime.startsWith("video/mp4") ? "mp4" : "webm"}`;
}

export async function saveVideo(blob: Blob) {
  const filename = videoFilename(blob.type);
  const file = new File([blob], filename, { type: blob.type });
  if (matchMedia("(pointer: coarse)").matches && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: filename });
      return;
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
    }
  }
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30_000);
}
/** Turn any recording into a standard (non-fragmented) H.264 + AAC MP4 that WhatsApp accepts.
 * MP4/H.264 recordings are only remuxed (fast); other formats are re-encoded, dropping to 720p
 * when the device stalls. Never hangs: each attempt is cancelled after STALL_MS without progress. */
export async function toWhatsAppMp4(blob: Blob, onProgress?: (fraction: number) => void): Promise<Blob> {
  const { Input, Output, Conversion, BlobSource, BufferTarget, Mp4OutputFormat, ALL_FORMATS } = await import("mediabunny");
  const probe = new Input({ source: new BlobSource(blob), formats: ALL_FORMATS });
  const probeTrack = await probe.getPrimaryVideoTrack().catch(() => null);
  const isAvc = probeTrack?.codec === "avc";
  // Always re-encode: browser recordings (even MP4/H.264) have variable timestamps and
  // fragmented layouts that many players and WhatsApp reject when only remuxed.
  void isAvc;
  const attempts: { longSide: number; transcode: boolean; fps: number }[] = [{ longSide: EXPORT_LONG_SIDE, transcode: true, fps: REC_FPS }, { longSide: EXPORT_LONG_SIDE, transcode: true, fps: 30 }, { longSide: 1280, transcode: true, fps: 30 }];
  for (const attempt of attempts) for (const withAac of [true, false]) {
    try {
      const input = new Input({ source: new BlobSource(blob), formats: ALL_FORMATS });
      const target = new BufferTarget();
      const output = new Output({ format: new Mp4OutputFormat({ fastStart: "in-memory" }), target });
      const track = await input.getPrimaryVideoTrack();
      const w = track?.displayWidth ?? attempt.longSide, h = track?.displayHeight ?? attempt.longSide;
      const scale = Math.min(1, attempt.longSide / Math.max(w, h));
      const even = (n: number) => Math.max(2, Math.round((n * scale) / 2) * 2);
      const conversion = await Conversion.init({
        input, output,
        video: attempt.transcode
          ? { codec: "avc", width: even(w), height: even(h), fit: "fill", bitrate: attempt.longSide > 1000 ? 9_000_000 : 5_000_000, frameRate: attempt.fps, keyFrameInterval: 1, forceTranscode: true }
          : {},
        audio: withAac ? { codec: "aac", bitrate: 128_000, forceTranscode: true } : { discard: true },
      });
      if (!conversion.isValid) continue;
      let last = Date.now();
      conversion.onProgress = p => { last = Date.now(); onProgress?.(p); };
      const watchdog = setInterval(() => { if (Date.now() - last > STALL_MS) void conversion.cancel(); }, 1000);
      try { await conversion.execute(); } finally { clearInterval(watchdog); }
      if (target.buffer?.byteLength) return new Blob([target.buffer], { type: "video/mp4" });
    } catch { /* try next attempt */ }
  }
  // Never hand back the raw browser recording: its fragmented layout is what WhatsApp rejects.
  throw new Error("mp4-conversion-failed");
}

const STALL_MS = 15_000;

/** True when the browser can encode video frames itself (WebCodecs), which renderMp4 needs. */
export function canRenderMp4() {
  return typeof VideoEncoder !== "undefined" && typeof document !== "undefined";
}

/** Render the scene frame by frame (fixed timestamps) and encode it straight to a non-fragmented
 * H.264 (+ silent AAC when available) MP4. No MediaRecorder and no decoding step: exact 60 fps,
 * no stalls, and it works on phones where converting a recording fails. Falls back to 30 fps,
 * 720p and software encoding before giving up. */
export async function renderMp4(opts: {
  source: HTMLCanvasElement;
  duration: number;
  renderAt: (seconds: number) => void;
  onProgress?: (fraction: number) => void;
  isCancelled?: () => boolean;
}): Promise<Blob> {
  const { Output, Mp4OutputFormat, BufferTarget, CanvasSource, AudioBufferSource, canEncodeVideo, canEncodeAudio } = await import("mediabunny");
  const even = (n: number) => Math.max(2, Math.floor(n / 2) * 2);
  const attempts = [
    { longSide: EXPORT_LONG_SIDE, fps: REC_FPS, bitrate: 8_000_000 },
    { longSide: EXPORT_LONG_SIDE, fps: 30, bitrate: 6_000_000 },
    { longSide: 1280, fps: 30, bitrate: 4_000_000 },
  ];
  const accel = ["no-preference", "prefer-software"] as const;
  const withAudio = typeof AudioBuffer !== "undefined" && (await canEncodeAudio("aac", { numberOfChannels: 2, sampleRate: 48_000, bitrate: 128_000 }).catch(() => false));
  let lastError: unknown = null;
  for (const attempt of attempts) for (const hardwareAcceleration of accel) {
    const sw = opts.source.width || attempt.longSide, sh = opts.source.height || attempt.longSide;
    const scale = Math.min(1, attempt.longSide / Math.max(sw, sh));
    const width = even(sw * scale), height = even(sh * scale);
    const ok = await canEncodeVideo("avc", { width, height, bitrate: attempt.bitrate, frameRate: attempt.fps, hardwareAcceleration }).catch(() => false);
    if (!ok) continue;
    const frame = document.createElement("canvas");
    frame.width = width; frame.height = height;
    const ctx = frame.getContext("2d");
    if (!ctx) break;
    const target = new BufferTarget();
    const output = new Output({ format: new Mp4OutputFormat({ fastStart: "in-memory" }), target });
    try {
      const video = new CanvasSource(frame, { codec: "avc", bitrate: attempt.bitrate, keyFrameInterval: 1, latencyMode: "quality", hardwareAcceleration });
      output.addVideoTrack(video, { frameRate: attempt.fps });
      const audio = withAudio ? new AudioBufferSource({ codec: "aac", bitrate: 128_000 }) : null;
      if (audio) output.addAudioTrack(audio);
      await output.start();
      if (audio) {
        await audio.add(new AudioBuffer({ length: Math.ceil(opts.duration * 48_000), numberOfChannels: 2, sampleRate: 48_000 }));
        audio.close();
      }
      const total = Math.max(1, Math.round(opts.duration * attempt.fps));
      for (let i = 0; i < total; i++) {
        if (opts.isCancelled?.()) throw new Error("cancelled");
        const t = i / attempt.fps;
        opts.renderAt(t);
        ctx.drawImage(opts.source, 0, 0, width, height);
        // Some phone encoders silently stop accepting frames; give up on this attempt and try the next one.
        await withTimeout(video.add(t, 1 / attempt.fps), FRAME_TIMEOUT_MS);
        if (i % 30 === 0) await new Promise(r => setTimeout(r, 0));
        if (i % 6 === 0 || i === total - 1) opts.onProgress?.((i + 1) / total);
      }
      video.close();
      await withTimeout(output.finalize(), 30_000);
      if (target.buffer?.byteLength) return new Blob([target.buffer], { type: "video/mp4" });
    } catch (error) {
      lastError = error;
      await output.cancel().catch(() => {});
      if (opts.isCancelled?.()) throw error;
    }
  }
  console.error("MP4 render failed", lastError);
  throw new Error("mp4-render-failed");
}

/** Full HD 60 fps export: the recording canvas and the WhatsApp conversion both target these. */
export const REC_FPS = 60;
export const EXPORT_LONG_SIDE = 1920;

const FRAME_TIMEOUT_MS = 6_000;
function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("encoder-stalled")), ms);
    promise.then(v => { clearTimeout(timer); resolve(v); }, e => { clearTimeout(timer); reject(e); });
  });
}

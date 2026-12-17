import { describe, expect, it } from "vitest";
import { EXPORT_LONG_SIDE, REC_FPS, supportedVideoType, videoFilename } from "./video";

describe("animated shirt video export", () => {
  it("exports in Full HD at 60 fps", () => {
    expect(EXPORT_LONG_SIDE).toBe(1920);
    expect(REC_FPS).toBe(60);
  });
  it("selects MP4 when the browser can encode it", () => {
    expect(supportedVideoType(type => type.startsWith("video/mp4"))).toBe("video/mp4;codecs=avc1.640033");
    expect(videoFilename("video/mp4")).toBe("DTFLEXPRO-camisa-animada.mp4");
  });
  it("uses a correctly named WebM when MP4 is unavailable", () => {
    expect(supportedVideoType(type => type === "video/webm;codecs=vp8")).toBe("video/webm;codecs=vp8");
    expect(videoFilename("video/webm;codecs=vp8")).toBe("DTFLEXPRO-camisa-animada.webm");
  });
  it("does not offer an unsupported encoder", () => {
    expect(supportedVideoType(() => false)).toBeNull();
  });
});
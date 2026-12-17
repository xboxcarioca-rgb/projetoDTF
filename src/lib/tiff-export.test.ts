import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { describe, expect, it } from 'vitest';

type Enc = { encode: (d: Uint8ClampedArray, w: number, h: number, o?: { spot?: boolean }) => Uint8Array };
const ctx: { DTFTiffExport?: Enc } = {};
runInNewContext(readFileSync('public/dtflex-tool/tiff-export.js', 'utf8'), ctx);
const tiff = ctx.DTFTiffExport!;

function samplesPerPixel(buf: Uint8Array) {
  const dv = new DataView(buf.buffer);
  const ifd = dv.getUint32(4);
  for (let k = 0; k < dv.getUint16(ifd); k++) {
    const p = ifd + 2 + k * 12;
    if (dv.getUint16(p) === 277) return dv.getUint16(p + 8);
  }
}

describe('TIFF da retícula', () => {
  const px = new Uint8ClampedArray([200, 10, 10, 255, 0, 0, 0, 0]);
  it('com spot ligado grava tinta branca (0) onde há arte e sem tinta (255) no transparente', () => {
    const buf = tiff.encode(px, 2, 1, { spot: true });
    expect(samplesPerPixel(buf)).toBe(5);
    expect(Array.from(buf.slice(buf.length - 10))).toEqual([200, 10, 10, 255, 0, 0, 0, 0, 0, 255]);
  });
  it('com spot desligado grava só RGB + transparência', () => {
    const buf = tiff.encode(px, 2, 1, { spot: false });
    expect(samplesPerPixel(buf)).toBe(4);
    expect(Array.from(buf.slice(buf.length - 8))).toEqual([200, 10, 10, 255, 0, 0, 0, 0]);
  });
});

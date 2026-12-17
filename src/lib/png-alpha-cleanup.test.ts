import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { describe, expect, it } from 'vitest';

const context: { DTFPngAlphaCleanup?: { normalizePixels: (data: Uint8ClampedArray) => Uint8ClampedArray } } = {};
runInNewContext(readFileSync('public/dtflex-tool/png-alpha-cleanup.js', 'utf8'), context);
const cleanup = context.DTFPngAlphaCleanup;
if (!cleanup) throw new Error('Missing PNG cleanup');

describe('final DTF PNG coverage', () => {
  it('leaves zero partially transparent pixels across every alpha value', () => {
    const data = new Uint8ClampedArray(256 * 4);
    for (let alpha = 0; alpha < 256; alpha++) data.set([60, 100, 200, alpha], alpha * 4);
    cleanup.normalizePixels(data);
    for (let alpha = 0; alpha < 256; alpha++) {
      expect(Array.from(data.slice(alpha * 4, alpha * 4 + 4))).toEqual(alpha < 128 ? [0, 0, 0, 0] : [60, 100, 200, 255]);
    }
  });
  it('preserves separated art pixels and their coordinates without cropping', () => {
    const data = new Uint8ClampedArray(100 * 4);
    data.set([220, 40, 90, 255], 0);
    data.set([10, 80, 160, 180], 99 * 4);
    cleanup.normalizePixels(data);
    expect(data.length).toBe(400);
    expect(Array.from(data.slice(0, 4))).toEqual([220, 40, 90, 255]);
    expect(Array.from(data.slice(396))).toEqual([10, 80, 160, 255]);
    expect(Array.from(data.slice(4, 8))).toEqual([0, 0, 0, 0]);
  });
});

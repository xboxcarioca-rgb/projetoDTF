import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { describe, expect, it } from 'vitest';

type RGB = { r: number; g: number; b: number };
type Lib = {
  oklab: (r: number, g: number, b: number) => number[];
  deltaE: (a: number[], b: number[]) => number;
  adaptPixels: (ref: Uint8ClampedArray, fabric: RGB) => Uint8ClampedArray;
  halftone: (d: Uint8ClampedArray, ref: Uint8ClampedArray, art: Uint8ClampedArray, w: number, h: number, o: Record<string, unknown>) => Uint8ClampedArray;
};
const context: { DTFColoredShirt?: Lib } = {};
runInNewContext(readFileSync('public/dtflex-tool/colored-shirt.js', 'utf8'), context);
const lib = context.DTFColoredShirt as Lib;

// Mesma grade 45° do index.html (regularDotKeep).
const CELL = 6, CA = Math.cos(Math.PI / 4), SA = Math.sin(Math.PI / 4);
function dot(x: number, y: number, keep: number) {
  if (keep >= 1) return true;
  if (keep <= 0) return false;
  const u = x * CA + y * SA, v = -x * SA + y * CA;
  const cu = ((u % CELL) + CELL) % CELL - CELL / 2, cv = ((v % CELL) + CELL) % CELL - CELL / 2;
  return Math.sqrt(cu * cu + cv * cv) / (CELL / 2) <= Math.sqrt(keep) * 1.13;
}
const hex = (h: string): RGB => { const n = parseInt(h.slice(1), 16); return { r: n >> 16, g: (n >> 8) & 255, b: n & 255 }; };
const FABRICS = { vermelha: '#DC2626', marinho: '#1E2A5A', verde: '#15803D', roxa: '#7C3AED', vinho: '#7F1D3A', cinza: '#374151' };

function flat(w: number, h: number, c: [number, number, number, number]) {
  const d = new Uint8ClampedArray(w * h * 4);
  for (let i = 0; i < d.length; i += 4) d.set(c, i);
  return d;
}
function run(ref: Uint8ClampedArray, w: number, h: number, fabric: RGB, density = 50) {
  const art = lib.adaptPixels(ref, fabric);
  const out = new Uint8ClampedArray(ref.length);
  lib.halftone(out, ref, art, w, h, { fabric, cell: 6, gridCell: 6, density, blackMode: 'keep', dot });
  return out;
}
const coverage = (d: Uint8ClampedArray) => { let on = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 0) on++; return on / (d.length / 4); };

describe('camisa colorida: a cor do tecido não apaga a arte', () => {
  for (const [name, h] of Object.entries(FABRICS)) {
    it(`área da mesma cor do tecido continua visível na camisa ${name}`, () => {
      const f = hex(h);
      const out = run(flat(60, 60, [f.r, f.g, f.b, 255]), 60, 60, f);
      expect(coverage(out)).toBeGreaterThan(0.3);
    });
  }
  it('preto continua sólido na camisa azul-marinho', () => {
    const out = run(flat(40, 40, [5, 5, 8, 255]), 40, 40, hex(FABRICS.marinho));
    expect(coverage(out)).toBe(1);
  });
  it('contorno fino escuro (olho/cabelo) não vira pontos na camisa cinza', () => {
    const w = 60, ref = flat(w, w, [200, 170, 140, 255]);
    for (let y = 0; y < w; y++) ref.set([60, 64, 75, 255], (y * w + 30) * 4);
    const out = run(ref, w, w, hex(FABRICS.cinza));
    for (let y = 0; y < w; y++) expect(out[(y * w + 30) * 4 + 3]).toBe(255);
  });
  it('fundo transparente continua transparente', () => {
    const out = run(flat(20, 20, [0, 0, 0, 0]), 20, 20, hex(FABRICS.verde));
    expect(coverage(out)).toBe(0);
  });
});

describe('camisa colorida: adaptação de contraste', () => {
  it('clareia/escurece só cores que somem no tecido, até o contraste mínimo', () => {
    const f = hex(FABRICS.vermelha), F = lib.oklab(f.r, f.g, f.b);
    const ref = new Uint8ClampedArray([f.r, f.g, f.b, 255, 230, 230, 40, 255]);
    const art = lib.adaptPixels(ref, f);
    expect(lib.deltaE(lib.oklab(art[0], art[1], art[2]), F)).toBeGreaterThan(0.14);
    expect(Array.from(art.slice(4))).toEqual([230, 230, 40, 255]);
  });
  it('não altera a arte original enviada', () => {
    const ref = flat(10, 10, [30, 40, 90, 255]), copy = new Uint8ClampedArray(ref);
    run(ref, 10, 10, hex(FABRICS.marinho));
    expect(ref).toEqual(copy);
  });
  it('mantém a ordem de claros e escuros', () => {
    const f = hex(FABRICS.vinho), F = lib.oklab(f.r, f.g, f.b);
    const ref = new Uint8ClampedArray([110, 20, 50, 255, 127, 29, 58, 255, 145, 40, 70, 255]);
    const art = lib.adaptPixels(ref, f);
    const L = [0, 4, 8].map((i) => lib.oklab(art[i], art[i + 1], art[i + 2])[0]);
    expect(L[0]).toBeLessThan(L[1]);
    expect(L[1]).toBeLessThan(L[2]);
    expect(F[0]).toBeGreaterThan(0);
  });
  it('mais quantidade de pontos aumenta a cobertura sem mudar a grade', () => {
    const f = hex(FABRICS.verde), ref = flat(60, 60, [f.r, f.g, f.b, 255]);
    expect(coverage(run(ref, 60, 60, f, 90))).toBeGreaterThan(coverage(run(ref, 60, 60, f, 10)));
  });
});

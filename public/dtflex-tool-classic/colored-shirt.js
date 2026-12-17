(function (root) {
  // Camisa colorida: a cor do tecido é apenas referência de contraste.
  // Nada aqui apaga pixel por semelhança com o tecido; a transparência
  // vem somente do Alpha original do PNG e da grade de retícula.
  var LIN = new Float64Array(256);
  for (var q = 0; q < 256; q++) { var c0 = q / 255; LIN[q] = c0 <= 0.04045 ? c0 / 12.92 : Math.pow((c0 + 0.055) / 1.055, 2.4); }

  function oklab(r, g, b) {
    var lr = LIN[r], lg = LIN[g], lb = LIN[b];
    var l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
    var m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
    var s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);
    return [
      0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
      1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
      0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s
    ];
  }
  function linRgb(L, a, b) {
    var l = L + 0.3963377774 * a + 0.2158037573 * b;
    var m = L - 0.1055613458 * a - 0.0638541728 * b;
    var s = L - 0.0894841775 * a - 1.291485548 * b;
    l = l * l * l; m = m * m * m; s = s * s * s;
    return [
      4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
      -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
      -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s
    ];
  }
  function inGamut(v) { return v[0] >= -1e-4 && v[0] <= 1.0001 && v[1] >= -1e-4 && v[1] <= 1.0001 && v[2] >= -1e-4 && v[2] <= 1.0001; }
  function gam(x) { x = Math.max(0, Math.min(1, x)); return x <= 0.0031308 ? 12.92 * x : 1.055 * Math.pow(x, 1 / 2.4) - 0.055; }
  // Volta para sRGB mantendo luminosidade e matiz; se sair do gamut,
  // reduz só o croma (nunca troca a cor por outra).
  function fromOklab(L, a, b) {
    var v = linRgb(L, a, b);
    if (!inGamut(v)) {
      var lo = 0, hi = 1;
      for (var k = 0; k < 14; k++) { var mid = (lo + hi) / 2; if (inGamut(linRgb(L, a * mid, b * mid))) lo = mid; else hi = mid; }
      v = linRgb(L, a * lo, b * lo);
    }
    return [Math.round(gam(v[0]) * 255), Math.round(gam(v[1]) * 255), Math.round(gam(v[2]) * 255)];
  }
  function deltaE(P, F) {
    var dl = P[0] - F[0], da = P[1] - F[1], db = P[2] - F[2];
    return Math.sqrt(dl * dl + da * da + db * db);
  }

  var TARGET = 0.16; // contraste mínimo desejado (ΔE OKLab) contra o tecido

  // Ajusta uma cor de pouco contraste com o tecido. Mantém matiz e croma
  // e move só a luminosidade para o lado em que ela já está (mais escura
  // continua mais escura, mais clara continua mais clara), de forma
  // contínua e monotônica — a hierarquia de tons é preservada.
  // Retorna null quando a cor já tem contraste suficiente.
  function adaptColor(r, g, b, F, T) {
    T = T || TARGET;
    var P = oklab(r, g, b);
    var dL = P[0] - F[0], da = P[1] - F[1], db = P[2] - F[2];
    var dab = Math.sqrt(da * da + db * db);
    if (dab >= T) return null;
    var need = Math.sqrt(T * T - dab * dab), ad = Math.abs(dL);
    if (ad >= 2 * need) return null;
    var side = dL > 0 ? 1 : dL < 0 ? -1 : (1 - F[0] > F[0] ? 1 : -1);
    var nd = ad + need * (1 - ad / (2 * need));
    var L = Math.max(0, Math.min(1, F[0] + side * nd));
    return fromOklab(L, P[1], P[2]);
  }

  // Cópia temporária adaptada ao tecido. `ref` nunca é alterado.
  function adaptPixels(ref, fabric, opts) {
    opts = opts || {};
    var F = oklab(fabric.r, fabric.g, fabric.b), T = opts.target || TARGET;
    var out = new Uint8ClampedArray(ref);
    // Pré-filtro por faixa de cor (18 bits): cores muito distantes do
    // tecido são puladas sem conversão; as próximas são calculadas exatas.
    var far = new Int8Array(1 << 18);
    for (var i = 0; i < ref.length; i += 4) {
      if (ref[i + 3] < 16) continue;
      var r = ref[i], g = ref[i + 1], b = ref[i + 2];
      var key = ((r >> 2) << 12) | ((g >> 2) << 6) | (b >> 2);
      var f = far[key];
      if (f === 0) { f = deltaE(oklab((r & 252) + 2, (g & 252) + 2, (b & 252) + 2), F) > 2 * T + 0.04 ? 1 : 2; far[key] = f; }
      if (f === 1) continue;
      if (opts.locked && opts.locked(i)) continue;
      var c = adaptColor(r, g, b, F, T);
      if (c) { out[i] = c[0]; out[i + 1] = c[1]; out[i + 2] = c[2]; }
    }
    return out;
  }

  // Detalhes finos (contornos, olhos, fios de cabelo, textos pequenos):
  // pixels que se destacam da média local. Ficam sólidos para a grade de
  // pontos não destruí-los. Janela deslizante: ~4 bytes por pixel.
  function detailMask(ref, w, h, radius, thr) {
    var n = w * h, r = Math.max(1, radius | 0), lum = new Uint8Array(n), op = new Uint8Array(n);
    for (var p = 0; p < n; p++) {
      var j = p * 4;
      if (ref[j + 3] >= 16) { op[p] = 1; lum[p] = (77 * ref[j] + 150 * ref[j + 1] + 29 * ref[j + 2]) >> 8; }
    }
    var hs = new Uint16Array(n), hc = new Uint8Array(n);
    for (var y = 0; y < h; y++) {
      var row = y * w, s = 0, cnt = 0;
      for (var x = -r; x < w + r; x++) {
        var xa = x + r;
        if (xa < w && op[row + xa]) { s += lum[row + xa]; cnt++; }
        var xr = x - r - 1;
        if (xr >= 0 && op[row + xr]) { s -= lum[row + xr]; cnt--; }
        if (x >= 0 && x < w) { hs[row + x] = s; hc[row + x] = cnt; }
      }
    }
    var cs = new Float64Array(w), cc = new Float64Array(w), out = new Uint8Array(n);
    for (var y0 = 0; y0 < Math.min(r, h); y0++) for (var x0 = 0; x0 < w; x0++) { cs[x0] += hs[y0 * w + x0]; cc[x0] += hc[y0 * w + x0]; }
    for (var yy = 0; yy < h; yy++) {
      var add = yy + r, sub = yy - r - 1;
      for (var xx = 0; xx < w; xx++) {
        if (add < h) { cs[xx] += hs[add * w + xx]; cc[xx] += hc[add * w + xx]; }
        if (sub >= 0) { cs[xx] -= hs[sub * w + xx]; cc[xx] -= hc[sub * w + xx]; }
        var pi = yy * w + xx;
        if (!op[pi] || cc[xx] <= 0) continue;
        if (Math.abs(lum[pi] - cs[xx] / cc[xx]) > thr) out[pi] = 1;
      }
    }
    return out;
  }

  // Retícula para camisa colorida, depois da adaptação de cores.
  // d: saída RGBA; ref: arte original; art: cópia adaptada.
  // o: { fabric, cell, gridCell, density 0..100, blackMode, rule(i),
  //      hasOnly, dot(x, y, keep), keepDark }
  function halftone(d, ref, art, w, h, o) {
    var F = oklab(o.fabric.r, o.fabric.g, o.fabric.b);
    var dens = Math.max(0, Math.min(100, o.density == null ? 50 : o.density)) / 100;
    var floor = 0.22 + 0.45 * dens; // nenhuma região some: cobertura mínima
    var gain = 0.75 + 0.5 * dens;
    var cell = o.cell || 6, grid = o.gridCell || 6;
    var detail = detailMask(ref, w, h, Math.max(2, Math.round(cell * 0.75)), 24);
    var keepDark = o.keepDark;
    for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) {
      var p = y * w + x, i = p * 4, ra = ref[i + 3];
      if (ra < 16) { d[i] = 0; d[i + 1] = 0; d[i + 2] = 0; d[i + 3] = 0; continue; }
      var rule = o.rule ? o.rule(i) : null;
      // Remoção só acontece quando o próprio cliente marca a cor (✖).
      if (rule === 'remove') { d[i] = 0; d[i + 1] = 0; d[i + 2] = 0; d[i + 3] = 0; continue; }
      if (rule === 'lock') { d[i] = ref[i]; d[i + 1] = ref[i + 1]; d[i + 2] = ref[i + 2]; d[i + 3] = ra; continue; }
      d[i] = art[i]; d[i + 1] = art[i + 1]; d[i + 2] = art[i + 2];
      if ((o.hasOnly && rule !== 'only') || detail[p] || (keepDark && keepDark[p])) { d[i + 3] = ra; continue; }
      var mx = Math.max(ref[i], ref[i + 1], ref[i + 2]);
      var keep;
      if (mx < 110 && o.blackMode === 'holes') {
        keep = Math.min(0.74, (0.12 + (mx / 110) * 0.6) * gain);
      } else {
        if (mx < 70) { d[i + 3] = ra; continue; } // preto sólido
        var dE = deltaE(oklab(art[i], art[i + 1], art[i + 2]), F);
        keep = Math.pow(Math.max(floor, Math.min(1, dE * 3.4 * gain)), 0.85);
      }
      if (keep >= 0.88) { d[i + 3] = ra; continue; }
      d[i + 3] = o.dot(x * grid / cell, y * grid / cell, Math.min(keep, 0.74)) ? ra : 0;
    }
    return d;
  }

  root.DTFColoredShirt = {
    oklab: oklab, fromOklab: fromOklab, deltaE: deltaE, adaptColor: adaptColor,
    adaptPixels: adaptPixels, detailMask: detailMask, halftone: halftone, TARGET: TARGET
  };
})(globalThis);

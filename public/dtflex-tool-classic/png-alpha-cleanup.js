(function (root) {
  // Only normalize coverage; never crop or select connected components.
  function normalizePixels(data) {
    for (var i = 0; i < data.length; i += 4) {
      if (data[i + 3] < 128) {
        data[i] = 0;
        data[i + 1] = 0;
        data[i + 2] = 0;
        data[i + 3] = 0;
      } else {
        data[i + 3] = 255;
      }
    }
    return data;
  }

  function cleanCanvas(canvas) {
    var ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) throw new Error('Não foi possível limpar o PNG final.');
    var W = canvas.width, H = canvas.height, S = 128;
    // Strips avoid a second full A2-sized pixel buffer.
    for (var y = 0; y < H; y += S) {
      var px = ctx.getImageData(0, y, W, Math.min(S, H - y));
      normalizePixels(px.data);
      ctx.putImageData(px, 0, y);
    }
    return canvas;
  }

  root.DTFPngAlphaCleanup = { normalizePixels: normalizePixels, cleanCanvas: cleanCanvas };
})(globalThis);

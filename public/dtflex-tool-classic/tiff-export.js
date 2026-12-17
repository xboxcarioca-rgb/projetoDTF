// Gera TIFF RGB 8 bits, 300 DPI, com transparência e canal spot opcional
// "Spot_Branco" (base branca DTF) gravado como canal extra nomeado no
// formato que o Photoshop e RIPs reconhecem (recursos 1045/1077).
(function (root) {
  function whiteBase(rgba) {
    var n = rgba.length / 4, out = new Uint8Array(n);
    for (var i = 0; i < n; i++) out[i] = rgba[i * 4 + 3] >= 128 ? 0 : 255; // Photoshop: 0 = tinta 100%
    return out;
  }

  function photoshopResources(name) {
    var bytes = [];
    function u8(v) { bytes.push(v & 255); }
    function u16(v) { u8(v >> 8); u8(v); }
    function u32(v) { u16(v >>> 16); u16(v); }
    function block(id, data) {
      bytes.push(56, 66, 73, 77); u16(id); u16(0); u32(data.length);
      for (var i = 0; i < data.length; i++) u8(data[i]);
      if (data.length % 2) u8(0);
    }
    var names = [];
    var len = name.length + 1;
    names.push(len >>> 24, (len >> 16) & 255, (len >> 8) & 255, len & 255);
    for (var i = 0; i < name.length; i++) { var c = name.charCodeAt(i); names.push(c >> 8, c & 255); }
    names.push(0, 0);
    block(1045, names);
    // DisplayInfo v1: RGB branco, opacidade 100%, tipo 2 = spot
    block(1077, [0, 0, 0, 1, 0, 0, 255, 255, 255, 255, 255, 255, 0, 0, 0, 100, 2]);
    return bytes;
  }

  function encode(rgba, width, height, opts) {
    opts = opts || {};
    var spot = !!opts.spot;
    var spp = spot ? 5 : 4;
    var base = spot ? whiteBase(rgba) : null;
    var n = width * height;
    var pix = new Uint8Array(n * spp);
    for (var i = 0, j = 0; i < n; i++) {
      var a = rgba[i * 4 + 3];
      pix[j++] = a ? rgba[i * 4] : 0; pix[j++] = a ? rgba[i * 4 + 1] : 0; pix[j++] = a ? rgba[i * 4 + 2] : 0;
      pix[j++] = a;
      if (spot) pix[j++] = base[i];
    }
    var irb = spot ? photoshopResources(opts.spotName || 'Spot_Branco') : null;
    var entries = [];
    var extra = [];
    function addExtra(arr) { var off = extra.length; for (var k = 0; k < arr.length; k++) extra.push(arr[k]); if (extra.length % 2) extra.push(0); return off; }
    var bpsOff = null, resOff = null, irbOff = null;
    var bps = []; for (var s = 0; s < spp; s++) bps.push(0, 8);
    bpsOff = addExtra(bps);
    resOff = addExtra([0, 0, 1, 44, 0, 0, 0, 1, 0, 0, 1, 44, 0, 0, 0, 1]);
    if (irb) irbOff = addExtra(irb);
    // tag, tipo, contagem, valor ou deslocamento (relativo a "extra")
    entries.push([256, 4, 1, width]);
    entries.push([257, 4, 1, height]);
    entries.push([258, 3, spp, { off: bpsOff }]);
    entries.push([259, 3, 1, 1]);
    entries.push([262, 3, 1, 2]);
    entries.push([273, 4, 1, { pixels: true }]);
    entries.push([277, 3, 1, spp]);
    entries.push([278, 4, 1, height]);
    entries.push([279, 4, 1, pix.length]);
    entries.push([282, 5, 1, { off: resOff }]);
    entries.push([283, 5, 1, { off: resOff + 8 }]);
    entries.push([284, 3, 1, 1]);
    entries.push([296, 3, 1, 2]);
    // ExtraSamples: 4 bytes ou menos VÃO DIRETO no campo do registro.
    // Guardar deslocamento aqui faz o Photoshop/libtiff ler lixo e recusar
    // o arquivo ("Bad value for ExtraSamples").
    entries.push([338, 3, spot ? 2 : 1, spot ? [2, 0] : 2]);
    if (irb) entries.push([34377, 7, irb.length, { off: irbOff }]);

    function typeSize(t) { return t === 3 ? 2 : t === 5 ? 8 : 4; }
    var ifdOff = 8, ifdSize = 2 + entries.length * 12 + 4;
    var extraStart = ifdOff + ifdSize;
    var pixStart = extraStart + extra.length;
    var buf = new Uint8Array(pixStart + pix.length);
    var dv = new DataView(buf.buffer);
    buf[0] = 77; buf[1] = 77; dv.setUint16(2, 42); dv.setUint32(4, ifdOff);
    dv.setUint16(ifdOff, entries.length);
    entries.forEach(function (e, k) {
      var p = ifdOff + 2 + k * 12, v = e[3];
      dv.setUint16(p, e[0]); dv.setUint16(p + 2, e[1]); dv.setUint32(p + 4, e[2]);
      if (Array.isArray(v)) {
        // array de SHORTs curto: grava os valores inline, big-endian
        var field = new Uint8Array(4);
        for (var q = 0; q < v.length; q++) { field[q * 2] = (v[q] >> 8) & 255; field[q * 2 + 1] = v[q] & 255; }
        buf.set(field, p + 8);
      } else if (typeof v === 'object') dv.setUint32(p + 8, v.pixels ? pixStart : extraStart + v.off);
      else if (e[1] === 3) dv.setUint16(p + 8, v);
      else dv.setUint32(p + 8, v);
    });
    dv.setUint32(ifdOff + ifdSize - 4, 0);
    buf.set(extra, extraStart);
    buf.set(pix, pixStart);
    return buf;
  }

  function fromCanvas(canvas, opts) {
    var d = canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height).data;
    return new Blob([encode(d, canvas.width, canvas.height, opts)], { type: 'image/tiff' });
  }

  root.DTFTiffExport = { encode: encode, whiteBase: whiteBase, fromCanvas: fromCanvas };
})(typeof window !== 'undefined' ? window : this);

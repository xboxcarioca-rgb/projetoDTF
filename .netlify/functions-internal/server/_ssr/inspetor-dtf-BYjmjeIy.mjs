import { j as jsxRuntimeExports, r as reactExports } from "../_libs/react.mjs";
import { q as Upload, _ as X, d as Minus, c as Plus, R as RotateCcw } from "../_libs/lucide-react.mjs";
const MIN_ZOOM = 0.25;
const MAX_ZOOM = 10;
const SHIRT_PRESETS = [
  { label: "Preta", color: "#000000" },
  { label: "Branca", color: "#FFFFFF" },
  { label: "Cinza", color: "#4B5563" },
  { label: "Azul Marinho", color: "#1E3A8A" },
  { label: "Vermelha", color: "#B91C1C" },
  { label: "Amarela", color: "#EAB308" },
  { label: "Verde", color: "#15803D" },
  { label: "Roxa", color: "#6D28D9" }
];
const CHECKERBOARD_STYLE = {
  backgroundColor: "#e5e7eb",
  backgroundImage: "linear-gradient(45deg, #cbd5e1 25%, transparent 25%), linear-gradient(-45deg, #cbd5e1 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #cbd5e1 75%), linear-gradient(-45deg, transparent 75%, #cbd5e1 75%)",
  backgroundSize: "20px 20px",
  backgroundPosition: "0 0, 0 10px, 10px -10px, -10px 0px"
};
function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}
function buildInspectionCanvas(sourceCanvas, mode) {
  const w = sourceCanvas.width;
  const h = sourceCanvas.height;
  const out = document.createElement("canvas");
  out.width = w;
  out.height = h;
  const ctx = out.getContext("2d", { willReadFrequently: true });
  if (!ctx) return { canvas: out, semiCount: 0, thinCount: 0 };
  if (mode === "original") {
    ctx.drawImage(sourceCanvas, 0, 0);
    return { canvas: out, semiCount: 0, thinCount: 0 };
  }
  const srcCtx = sourceCanvas.getContext("2d", { willReadFrequently: true });
  if (!srcCtx) return { canvas: out, semiCount: 0, thinCount: 0 };
  const imgData = srcCtx.getImageData(0, 0, w, h);
  const src = imgData.data;
  const dstData = ctx.createImageData(w, h);
  const dst = dstData.data;
  let semiCount = 0;
  let thinCount = 0;
  if (mode === "semitransparent") {
    for (let i = 0; i < src.length; i += 4) {
      const a = src[i + 3];
      if (a > 0 && a < 255) {
        semiCount++;
        dst[i] = 255;
        dst[i + 1] = 0;
        dst[i + 2] = 255;
        dst[i + 3] = 255;
      } else if (a === 255) {
        dst[i] = src[i] * 0.28;
        dst[i + 1] = src[i + 1] * 0.28;
        dst[i + 2] = src[i + 2] * 0.28;
        dst[i + 3] = 220;
      } else {
        dst[i + 3] = 0;
      }
    }
    ctx.putImageData(dstData, 0, 0);
    return { canvas: out, semiCount, thinCount };
  }
  const alphaMask = new Uint8Array(w * h);
  for (let p = 0; p < w * h; p++) {
    alphaMask[p] = src[p * 4 + 3] >= 128 ? 1 : 0;
  }
  const eroded = new Uint8Array(w * h);
  for (let y = 1; y < h - 1; y++) {
    const row = y * w;
    for (let x = 1; x < w - 1; x++) {
      const idx = row + x;
      if (!alphaMask[idx]) continue;
      if (alphaMask[idx - 1] && alphaMask[idx + 1] && alphaMask[idx - w] && alphaMask[idx + w] && alphaMask[idx - w - 1] && alphaMask[idx - w + 1] && alphaMask[idx + w - 1] && alphaMask[idx + w + 1]) {
        eroded[idx] = 1;
      }
    }
  }
  for (let y = 0; y < h; y++) {
    const row = y * w;
    for (let x = 0; x < w; x++) {
      const idx = row + x;
      const p = idx * 4;
      const a = src[p + 3];
      if (!alphaMask[idx]) {
        if (a > 0) {
          dst[p] = 255;
          dst[p + 1] = 230;
          dst[p + 2] = 0;
          dst[p + 3] = 120;
        } else {
          dst[p + 3] = 0;
        }
        continue;
      }
      let inOpened = false;
      for (let dy = -1; dy <= 1 && !inOpened; dy++) {
        const ny = y + dy;
        if (ny < 0 || ny >= h) continue;
        const nRow = ny * w;
        for (let dx = -1; dx <= 1; dx++) {
          const nx = x + dx;
          if (nx >= 0 && nx < w && eroded[nRow + nx]) {
            inOpened = true;
            break;
          }
        }
      }
      if (!inOpened) {
        thinCount++;
        dst[p] = 255;
        dst[p + 1] = 230;
        dst[p + 2] = 0;
        dst[p + 3] = 255;
      } else {
        dst[p] = src[p] * 0.25;
        dst[p + 1] = src[p + 1] * 0.25;
        dst[p + 2] = src[p + 2] * 0.25;
        dst[p + 3] = 215;
      }
    }
  }
  ctx.putImageData(dstData, 0, 0);
  return { canvas: out, semiCount, thinCount };
}
function DtfArtInspector({
  src,
  name,
  allowUpload = true,
  onClose,
  initialShirtColor = "#1E3A8A"
}) {
  const viewportRef = reactExports.useRef(null);
  const displayCanvasRef = reactExports.useRef(null);
  const sourceCanvasRef = reactExports.useRef(null);
  const cacheRef = reactExports.useRef({});
  const [imageUrl, setImageUrl] = reactExports.useState(src ?? null);
  const [imageName, setImageName] = reactExports.useState(name ?? "Arte DTF");
  const [imgSize, setImgSize] = reactExports.useState(null);
  const [inspectionMode, setInspectionMode] = reactExports.useState("original");
  const [backdrop, setBackdrop] = reactExports.useState("black");
  const [shirtColor, setShirtColor] = reactExports.useState(initialShirtColor);
  const [showColorMenu, setShowColorMenu] = reactExports.useState(false);
  const [zoom, setZoom] = reactExports.useState(1);
  const [pan, setPan] = reactExports.useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = reactExports.useState(false);
  const [processing, setProcessing] = reactExports.useState(false);
  const [stats, setStats] = reactExports.useState({
    semiCount: 0,
    thinCount: 0
  });
  const dragStartRef = reactExports.useRef(null);
  const pinchRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (src) {
      setImageUrl(src);
      if (name) setImageName(name);
    }
  }, [src, name]);
  const fitToScreen = reactExports.useCallback((w, h) => {
    const vp = viewportRef.current;
    if (!vp || w <= 0 || h <= 0) {
      setZoom(1);
      setPan({ x: 0, y: 0 });
      return;
    }
    const pad = 48;
    const availW = Math.max(120, vp.clientWidth - pad);
    const availH = Math.max(120, vp.clientHeight - pad);
    const nextZoom = clamp(Math.min(availW / w, availH / h), MIN_ZOOM, 1.5);
    setZoom(nextZoom);
    setPan({ x: 0, y: 0 });
  }, []);
  reactExports.useEffect(() => {
    if (!imageUrl) return;
    let cancelled = false;
    setProcessing(true);
    cacheRef.current = {};
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      if (cancelled) return;
      const w = img.naturalWidth;
      const h = img.naturalHeight;
      const off = document.createElement("canvas");
      off.width = w;
      off.height = h;
      const ctx = off.getContext("2d");
      if (ctx) {
        ctx.drawImage(img, 0, 0);
      }
      sourceCanvasRef.current = off;
      cacheRef.current = { original: off };
      setImgSize({ w, h });
      setInspectionMode("original");
      setStats({ semiCount: 0, thinCount: 0 });
      fitToScreen(w, h);
      setProcessing(false);
    };
    img.onerror = () => {
      if (cancelled) return;
      setProcessing(false);
    };
    img.src = imageUrl;
    return () => {
      cancelled = true;
    };
  }, [imageUrl, fitToScreen]);
  reactExports.useEffect(() => {
    const srcCanvas = sourceCanvasRef.current;
    const display = displayCanvasRef.current;
    if (!srcCanvas || !display || !imgSize) return;
    const renderToDisplay = (processed) => {
      display.width = processed.width;
      display.height = processed.height;
      const ctx = display.getContext("2d");
      if (!ctx) return;
      ctx.imageSmoothingEnabled = zoom <= 2;
      ctx.clearRect(0, 0, display.width, display.height);
      ctx.drawImage(processed, 0, 0);
    };
    const cached = cacheRef.current[inspectionMode];
    if (cached) {
      renderToDisplay(cached);
      return;
    }
    setProcessing(true);
    const id = window.requestAnimationFrame(() => {
      const result = buildInspectionCanvas(srcCanvas, inspectionMode);
      cacheRef.current[inspectionMode] = result.canvas;
      if (inspectionMode === "semitransparent") {
        setStats((s) => ({ ...s, semiCount: result.semiCount }));
      } else if (inspectionMode === "thin") {
        setStats((s) => ({ ...s, thinCount: result.thinCount }));
      }
      renderToDisplay(result.canvas);
      setProcessing(false);
    });
    return () => window.cancelAnimationFrame(id);
  }, [inspectionMode, imgSize, zoom]);
  const applyZoomAtPoint = reactExports.useCallback(
    (nextZoomRaw, clientX, clientY) => {
      const nextZoom = clamp(nextZoomRaw, MIN_ZOOM, MAX_ZOOM);
      const vp = viewportRef.current;
      if (!vp || clientX === void 0 || clientY === void 0) {
        setZoom(nextZoom);
        return;
      }
      const rect = vp.getBoundingClientRect();
      const cx = clientX - rect.left - rect.width / 2;
      const cy = clientY - rect.top - rect.height / 2;
      setPan((prevPan) => {
        const ratio = nextZoom / zoom;
        return {
          x: cx - (cx - prevPan.x) * ratio,
          y: cy - (cy - prevPan.y) * ratio
        };
      });
      setZoom(nextZoom);
    },
    [zoom]
  );
  const handleWheel = (e) => {
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.18 : 1 / 1.18;
    applyZoomAtPoint(zoom * factor, e.clientX, e.clientY);
  };
  const handleMouseDown = (e) => {
    if (e.button !== 0 || !imgSize) return;
    setIsDragging(true);
    dragStartRef.current = { x: e.clientX, y: e.clientY, panX: pan.x, panY: pan.y };
  };
  const handleMouseMove = (e) => {
    if (!isDragging || !dragStartRef.current) return;
    setPan({
      x: dragStartRef.current.panX + (e.clientX - dragStartRef.current.x),
      y: dragStartRef.current.panY + (e.clientY - dragStartRef.current.y)
    });
  };
  const stopDragging = () => {
    setIsDragging(false);
    dragStartRef.current = null;
  };
  const handleTouchStart = (e) => {
    if (e.touches.length === 1) {
      const t = e.touches[0];
      dragStartRef.current = { x: t.clientX, y: t.clientY, panX: pan.x, panY: pan.y };
      pinchRef.current = null;
    } else if (e.touches.length === 2) {
      const [t1, t2] = [e.touches[0], e.touches[1]];
      const dist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
      pinchRef.current = {
        dist,
        zoom,
        midX: (t1.clientX + t2.clientX) / 2,
        midY: (t1.clientY + t2.clientY) / 2
      };
      dragStartRef.current = null;
    }
  };
  const handleTouchMove = (e) => {
    if (e.touches.length === 1 && dragStartRef.current) {
      const t = e.touches[0];
      setPan({
        x: dragStartRef.current.panX + (t.clientX - dragStartRef.current.x),
        y: dragStartRef.current.panY + (t.clientY - dragStartRef.current.y)
      });
    } else if (e.touches.length === 2 && pinchRef.current) {
      const [t1, t2] = [e.touches[0], e.touches[1]];
      const dist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
      const scale = dist / Math.max(1, pinchRef.current.dist);
      applyZoomAtPoint(pinchRef.current.zoom * scale, pinchRef.current.midX, pinchRef.current.midY);
    }
  };
  const handleFileUpload = (file) => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setImageName(file.name);
    setImageUrl(url);
  };
  const backdropStyle = backdrop === "checkerboard" ? CHECKERBOARD_STYLE : backdrop === "white" ? { backgroundColor: "#FFFFFF" } : backdrop === "black" ? { backgroundColor: "#000000" } : { backgroundColor: shirtColor };
  const zoomPercent = Math.round(zoom * 100);
  const pixelated = zoom > 2;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex h-full w-full flex-col overflow-hidden bg-zinc-950 text-white", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "z-30 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-zinc-900/95 px-3 py-2.5 backdrop-blur sm:px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-1.5 rounded-full bg-black/40 p-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setInspectionMode("original"),
            className: `rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${inspectionMode === "original" ? "bg-blue-600 text-white shadow" : "text-zinc-300 hover:bg-white/10 hover:text-white"}`,
            children: "Original"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setInspectionMode("semitransparent"),
            className: `rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${inspectionMode === "semitransparent" ? "bg-fuchsia-600 text-white shadow" : "text-zinc-300 hover:bg-white/10 hover:text-white"}`,
            children: "Semitransparências"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setInspectionMode("thin"),
            className: `rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${inspectionMode === "thin" ? "bg-amber-400 text-zinc-950 shadow" : "text-zinc-300 hover:bg-white/10 hover:text-white"}`,
            children: "Áreas finas"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex flex-wrap items-center gap-1 rounded-full bg-black/40 p-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => {
                setBackdrop("checkerboard");
                setShowColorMenu(false);
              },
              className: `rounded-full px-3 py-1.5 text-xs font-semibold transition ${backdrop === "checkerboard" ? "bg-zinc-200 text-zinc-950 shadow" : "text-zinc-300 hover:bg-white/10"}`,
              children: "Xadrez"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => {
                setBackdrop("white");
                setShowColorMenu(false);
              },
              className: `rounded-full px-3 py-1.5 text-xs font-semibold transition ${backdrop === "white" ? "bg-white text-zinc-950 shadow" : "text-zinc-300 hover:bg-white/10"}`,
              children: "Branco"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => {
                setBackdrop("black");
                setShowColorMenu(false);
              },
              className: `rounded-full px-3 py-1.5 text-xs font-semibold transition ${backdrop === "black" ? "bg-zinc-800 text-white ring-1 ring-white/40 shadow" : "text-zinc-300 hover:bg-white/10"}`,
              children: "Preto"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => {
                setBackdrop("color");
                setShowColorMenu((s) => !s);
              },
              className: `inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${backdrop === "color" ? "bg-zinc-700 text-white ring-1 ring-white/40 shadow" : "text-zinc-300 hover:bg-white/10"}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "h-3 w-3 rounded-full border border-white/40",
                    style: { backgroundColor: shirtColor }
                  }
                ),
                "Cor"
              ]
            }
          ),
          showColorMenu && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute right-0 top-12 z-40 w-56 rounded-2xl border border-white/15 bg-zinc-900 p-3 shadow-2xl", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2 flex items-center justify-between text-xs text-zinc-300", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Cor da camiseta" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "color",
                  value: shirtColor,
                  onChange: (e) => {
                    setShirtColor(e.target.value);
                    setBackdrop("color");
                  },
                  className: "h-7 w-10 cursor-pointer rounded border border-white/20 bg-transparent"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-4 gap-1.5", children: SHIRT_PRESETS.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                title: p.label,
                onClick: () => {
                  setShirtColor(p.color);
                  setBackdrop("color");
                },
                className: "h-7 rounded-md border border-white/25 transition hover:scale-105",
                style: { backgroundColor: p.color }
              },
              p.color
            )) })
          ] })
        ] }),
        allowUpload && /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#ea011a] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#c80016]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "h-3.5 w-3.5" }),
          "Abrir arte",
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "file",
              accept: "image/*,.png,.jpg,.jpeg,.webp",
              className: "hidden",
              onChange: (e) => {
                handleFileUpload(e.target.files?.[0]);
                e.target.value = "";
              }
            }
          )
        ] }),
        onClose && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: onClose,
            "aria-label": "Fechar inspetor",
            className: "rounded-full border border-white/15 bg-white/5 p-1.5 text-zinc-300 hover:bg-white/15 hover:text-white",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        ref: viewportRef,
        onWheel: handleWheel,
        onMouseDown: handleMouseDown,
        onMouseMove: handleMouseMove,
        onMouseUp: stopDragging,
        onMouseLeave: stopDragging,
        onTouchStart: handleTouchStart,
        onTouchMove: handleTouchMove,
        onTouchEnd: stopDragging,
        className: `relative flex flex-1 touch-none items-center justify-center overflow-hidden transition-colors duration-150 ${imgSize ? isDragging ? "cursor-grabbing" : "cursor-grab" : "cursor-default"}`,
        style: backdropStyle,
        children: [
          !imageUrl && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl border border-white/15 bg-black/75 p-6 text-center text-white backdrop-blur", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold", children: "Visualizador e Inspetor de Arte DTF" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-1 text-xs text-zinc-400", children: [
              "Clique em ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Abrir arte" }),
              " acima para inspecionar um arquivo PNG/JPG/WebP com zoom de até 1000%."
            ] })
          ] }),
          imageUrl && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              style: {
                transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
                transformOrigin: "center center",
                willChange: "transform"
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "canvas",
                {
                  ref: displayCanvasRef,
                  className: "block select-none",
                  style: {
                    imageRendering: pixelated ? "pixelated" : "auto",
                    boxShadow: "0 12px 40px rgba(0,0,0,0.35)"
                  }
                }
              )
            }
          ),
          imgSize && (inspectionMode !== "original" || processing) && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute left-3 top-3 rounded-full bg-black/80 px-3 py-1 text-[11px] font-medium text-white backdrop-blur", children: processing ? "Analisando pixels…" : inspectionMode === "semitransparent" ? `Semitransparências (magenta): ${stats.semiCount.toLocaleString("pt-BR")} px` : `Áreas finas < 2–3px (amarelo): ${stats.thinCount.toLocaleString("pt-BR")} px` }),
          imgSize && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pointer-events-none absolute bottom-4 left-4 hidden rounded-full bg-black/70 px-3 py-1 text-[11px] text-zinc-200 backdrop-blur sm:block", children: [
            imageName,
            " · ",
            imgSize.w,
            "×",
            imgSize.h,
            "px",
            pixelated ? " · Nitidez 1:1 (Pixelated)" : ""
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-4 right-4 z-30 flex items-center gap-1 rounded-full bg-white/95 px-2 py-1 text-zinc-900 shadow-lg backdrop-blur", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => applyZoomAtPoint(zoom / 1.25),
                "aria-label": "Diminuir zoom",
                className: "flex h-8 w-8 items-center justify-center rounded-full hover:bg-zinc-200 active:scale-95",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "h-4 w-4" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "min-w-[52px] text-center font-mono text-xs font-bold text-zinc-900", children: [
              zoomPercent,
              "%"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => applyZoomAtPoint(zoom * 1.25),
                "aria-label": "Aumentar zoom",
                className: "flex h-8 w-8 items-center justify-center rounded-full hover:bg-zinc-200 active:scale-95",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-0.5 h-5 w-px bg-zinc-300" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => imgSize && fitToScreen(imgSize.w, imgSize.h),
                "aria-label": "Ajustar à tela",
                title: "Reset / Ajustar à tela",
                className: "flex h-8 w-8 items-center justify-center rounded-full hover:bg-zinc-200 active:scale-95",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { className: "h-4 w-4" })
              }
            )
          ] })
        ]
      }
    )
  ] });
}
function InspetorDtfPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-screen w-screen overflow-hidden bg-zinc-950", children: /* @__PURE__ */ jsxRuntimeExports.jsx(DtfArtInspector, { allowUpload: true }) });
}
export {
  InspetorDtfPage as component
};

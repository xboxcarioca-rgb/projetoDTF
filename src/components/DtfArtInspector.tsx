import React, { useCallback, useEffect, useRef, useState } from "react";
import { Minus, Plus, RotateCcw, Upload, X } from "lucide-react";

export type InspectionMode = "original" | "semitransparent" | "thin";
export type BackdropMode = "checkerboard" | "white" | "black" | "color";

export interface DtfArtInspectorProps {
  /** URL (ou dataURL/blobURL) inicial da arte PNG/JPG/WebP */
  src?: string | null;
  /** Nome opcional do arquivo para exibição */
  name?: string;
  /** Permite enviar uma arte direto do aparelho/computador */
  allowUpload?: boolean;
  /** Callback para fechar o modal/overlay quando embutido */
  onClose?: () => void;
  /** Cor inicial do seletor quando o modo for "Cor" */
  initialShirtColor?: string;
}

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
  { label: "Roxa", color: "#6D28D9" },
];

const CHECKERBOARD_STYLE: React.CSSProperties = {
  backgroundColor: "#e5e7eb",
  backgroundImage:
    "linear-gradient(45deg, #cbd5e1 25%, transparent 25%), linear-gradient(-45deg, #cbd5e1 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #cbd5e1 75%), linear-gradient(-45deg, transparent 75%, #cbd5e1 75%)",
  backgroundSize: "20px 20px",
  backgroundPosition: "0 0, 0 10px, 10px -10px, -10px 0px",
};

function clamp(val: number, min: number, max: number) {
  return Math.max(min, Math.min(max, val));
}

/**
 * Analisa o canal Alpha em um buffer já carregado:
 * - Semitransparências: destaca pixels com 0 < alpha < 255 em magenta neon (#FF00FF)
 * - Áreas finas: filtro morfológico (erosão 3x3 / abertura rápida) no canal Alpha
 *   para destacar traços/detalhes com espessura < 2–3px em ciano/amarelo vibrante
 */
function buildInspectionCanvas(
  sourceCanvas: HTMLCanvasElement,
  mode: InspectionMode,
): { canvas: HTMLCanvasElement; semiCount: number; thinCount: number } {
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
        // Magenta neon #FF00FF sobre áreas de falha de transparência
        dst[i] = 255;
        dst[i + 1] = 0;
        dst[i + 2] = 255;
        dst[i + 3] = 255;
      } else if (a === 255) {
        // Escurece a arte sólida para evidenciar o magenta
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

  // Modo "thin" — Detecção morfológica de traços finos (< 2px–3px) no canal Alpha
  const alphaMask = new Uint8Array(w * h);
  for (let p = 0; p < w * h; p++) {
    alphaMask[p] = src[p * 4 + 3] >= 128 ? 1 : 0;
  }

  // Erosão 1px (detecta o núcleo sólido que sobrevive)
  const eroded = new Uint8Array(w * h);
  for (let y = 1; y < h - 1; y++) {
    const row = y * w;
    for (let x = 1; x < w - 1; x++) {
      const idx = row + x;
      if (!alphaMask[idx]) continue;
      if (
        alphaMask[idx - 1] &&
        alphaMask[idx + 1] &&
        alphaMask[idx - w] &&
        alphaMask[idx + w] &&
        alphaMask[idx - w - 1] &&
        alphaMask[idx - w + 1] &&
        alphaMask[idx + w - 1] &&
        alphaMask[idx + w + 1]
      ) {
        eroded[idx] = 1;
      }
    }
  }

  // Dilatação 1px do núcleo (abertura morfológica: o que sobrar fora é traço < 2–3px)
  for (let y = 0; y < h; y++) {
    const row = y * w;
    for (let x = 0; x < w; x++) {
      const idx = row + x;
      const p = idx * 4;
      const a = src[p + 3];
      if (!alphaMask[idx]) {
        // Mantém semitransparência muito baixa apenas sutilmente escurecida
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
        // Amarelo/ciano vibrante de alerta para áreas finas de risco
        dst[p] = 255;
        dst[p + 1] = 230;
        dst[p + 2] = 0;
        dst[p + 3] = 255;
      } else {
        // Escurece o corpo grosso para destacar os traços finos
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

export function DtfArtInspector({
  src,
  name,
  allowUpload = true,
  onClose,
  initialShirtColor = "#1E3A8A",
}: DtfArtInspectorProps) {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const displayCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const sourceCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const cacheRef = useRef<Partial<Record<InspectionMode, HTMLCanvasElement>>>({});

  const [imageUrl, setImageUrl] = useState<string | null>(src ?? null);
  const [imageName, setImageName] = useState<string>(name ?? "Arte DTF");
  const [imgSize, setImgSize] = useState<{ w: number; h: number } | null>(null);
  const [inspectionMode, setInspectionMode] = useState<InspectionMode>("original");
  const [backdrop, setBackdrop] = useState<BackdropMode>("black");
  const [shirtColor, setShirtColor] = useState<string>(initialShirtColor);
  const [showColorMenu, setShowColorMenu] = useState(false);

  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [stats, setStats] = useState<{ semiCount: number; thinCount: number }>({
    semiCount: 0,
    thinCount: 0,
  });

  const dragStartRef = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null);
  const pinchRef = useRef<{ dist: number; zoom: number; midX: number; midY: number } | null>(null);

  useEffect(() => {
    if (src) {
      setImageUrl(src);
      if (name) setImageName(name);
    }
  }, [src, name]);

  const fitToScreen = useCallback((w: number, h: number) => {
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

  // Carrega a imagem em um canvas offscreen (uma única vez)
  useEffect(() => {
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

  // Renderiza o modo de inspeção selecionado (com cache para troca instantânea)
  useEffect(() => {
    const srcCanvas = sourceCanvasRef.current;
    const display = displayCanvasRef.current;
    if (!srcCanvas || !display || !imgSize) return;

    const renderToDisplay = (processed: HTMLCanvasElement) => {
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

  // Zoom focado exatamente em um ponto da viewport (cursor ou pinça)
  const applyZoomAtPoint = useCallback(
    (nextZoomRaw: number, clientX?: number, clientY?: number) => {
      const nextZoom = clamp(nextZoomRaw, MIN_ZOOM, MAX_ZOOM);
      const vp = viewportRef.current;
      if (!vp || clientX === undefined || clientY === undefined) {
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
          y: cy - (cy - prevPan.y) * ratio,
        };
      });
      setZoom(nextZoom);
    },
    [zoom],
  );

  // Scroll do mouse para zoom focado no cursor
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.18 : 1 / 1.18;
    applyZoomAtPoint(zoom * factor, e.clientX, e.clientY);
  };

  // Arrastar (Pan) com mouse
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0 || !imgSize) return;
    setIsDragging(true);
    dragStartRef.current = { x: e.clientX, y: e.clientY, panX: pan.x, panY: pan.y };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStartRef.current) return;
    setPan({
      x: dragStartRef.current.panX + (e.clientX - dragStartRef.current.x),
      y: dragStartRef.current.panY + (e.clientY - dragStartRef.current.y),
    });
  };

  const stopDragging = () => {
    setIsDragging(false);
    dragStartRef.current = null;
  };

  // Toque (Pan + Pinça no mobile)
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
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
        midY: (t1.clientY + t2.clientY) / 2,
      };
      dragStartRef.current = null;
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 1 && dragStartRef.current) {
      const t = e.touches[0];
      setPan({
        x: dragStartRef.current.panX + (t.clientX - dragStartRef.current.x),
        y: dragStartRef.current.panY + (t.clientY - dragStartRef.current.y),
      });
    } else if (e.touches.length === 2 && pinchRef.current) {
      const [t1, t2] = [e.touches[0], e.touches[1]];
      const dist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
      const scale = dist / Math.max(1, pinchRef.current.dist);
      applyZoomAtPoint(pinchRef.current.zoom * scale, pinchRef.current.midX, pinchRef.current.midY);
    }
  };

  const handleFileUpload = (file: File | undefined) => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setImageName(file.name);
    setImageUrl(url);
  };

  const backdropStyle: React.CSSProperties =
    backdrop === "checkerboard"
      ? CHECKERBOARD_STYLE
      : backdrop === "white"
        ? { backgroundColor: "#FFFFFF" }
        : backdrop === "black"
          ? { backgroundColor: "#000000" }
          : { backgroundColor: shirtColor };

  const zoomPercent = Math.round(zoom * 100);
  const pixelated = zoom > 2;

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-zinc-950 text-white">
      {/* Barra Superior (Toolbar) */}
      <div className="z-30 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-zinc-900/95 px-3 py-2.5 backdrop-blur sm:px-4">
        {/* Grupo Esquerdo — Modos de Inspeção */}
        <div className="flex flex-wrap items-center gap-1.5 rounded-full bg-black/40 p-1">
          <button
            type="button"
            onClick={() => setInspectionMode("original")}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              inspectionMode === "original"
                ? "bg-blue-600 text-white shadow"
                : "text-zinc-300 hover:bg-white/10 hover:text-white"
            }`}
          >
            Original
          </button>
          <button
            type="button"
            onClick={() => setInspectionMode("semitransparent")}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              inspectionMode === "semitransparent"
                ? "bg-fuchsia-600 text-white shadow"
                : "text-zinc-300 hover:bg-white/10 hover:text-white"
            }`}
          >
            Semitransparências
          </button>
          <button
            type="button"
            onClick={() => setInspectionMode("thin")}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              inspectionMode === "thin"
                ? "bg-amber-400 text-zinc-950 shadow"
                : "text-zinc-300 hover:bg-white/10 hover:text-white"
            }`}
          >
            Áreas finas
          </button>
        </div>

        {/* Grupo Direito — Fundos e Transparência */}
        <div className="flex flex-wrap items-center gap-1.5">
          <div className="relative flex flex-wrap items-center gap-1 rounded-full bg-black/40 p-1">
            <button
              type="button"
              onClick={() => {
                setBackdrop("checkerboard");
                setShowColorMenu(false);
              }}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                backdrop === "checkerboard"
                  ? "bg-zinc-200 text-zinc-950 shadow"
                  : "text-zinc-300 hover:bg-white/10"
              }`}
            >
              Xadrez
            </button>
            <button
              type="button"
              onClick={() => {
                setBackdrop("white");
                setShowColorMenu(false);
              }}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                backdrop === "white"
                  ? "bg-white text-zinc-950 shadow"
                  : "text-zinc-300 hover:bg-white/10"
              }`}
            >
              Branco
            </button>
            <button
              type="button"
              onClick={() => {
                setBackdrop("black");
                setShowColorMenu(false);
              }}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                backdrop === "black"
                  ? "bg-zinc-800 text-white ring-1 ring-white/40 shadow"
                  : "text-zinc-300 hover:bg-white/10"
              }`}
            >
              Preto
            </button>
            <button
              type="button"
              onClick={() => {
                setBackdrop("color");
                setShowColorMenu((s) => !s);
              }}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                backdrop === "color"
                  ? "bg-zinc-700 text-white ring-1 ring-white/40 shadow"
                  : "text-zinc-300 hover:bg-white/10"
              }`}
            >
              <span
                className="h-3 w-3 rounded-full border border-white/40"
                style={{ backgroundColor: shirtColor }}
              />
              Cor
            </button>

            {showColorMenu && (
              <div className="absolute right-0 top-12 z-40 w-56 rounded-2xl border border-white/15 bg-zinc-900 p-3 shadow-2xl">
                <div className="mb-2 flex items-center justify-between text-xs text-zinc-300">
                  <span>Cor da camiseta</span>
                  <input
                    type="color"
                    value={shirtColor}
                    onChange={(e) => {
                      setShirtColor(e.target.value);
                      setBackdrop("color");
                    }}
                    className="h-7 w-10 cursor-pointer rounded border border-white/20 bg-transparent"
                  />
                </div>
                <div className="grid grid-cols-4 gap-1.5">
                  {SHIRT_PRESETS.map((p) => (
                    <button
                      key={p.color}
                      type="button"
                      title={p.label}
                      onClick={() => {
                        setShirtColor(p.color);
                        setBackdrop("color");
                      }}
                      className="h-7 rounded-md border border-white/25 transition hover:scale-105"
                      style={{ backgroundColor: p.color }}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {allowUpload && (
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#ea011a] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#c80016]">
              <Upload className="h-3.5 w-3.5" />
              Abrir arte
              <input
                type="file"
                accept="image/*,.png,.jpg,.jpeg,.webp"
                className="hidden"
                onChange={(e) => {
                  handleFileUpload(e.target.files?.[0]);
                  e.target.value = "";
                }}
              />
            </label>
          )}

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar inspetor"
              className="rounded-full border border-white/15 bg-white/5 p-1.5 text-zinc-300 hover:bg-white/15 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Área Interativa de Zoom & Pan */}
      <div
        ref={viewportRef}
        onWheel={handleWheel}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={stopDragging}
        onMouseLeave={stopDragging}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={stopDragging}
        className={`relative flex flex-1 touch-none items-center justify-center overflow-hidden transition-colors duration-150 ${
          imgSize ? (isDragging ? "cursor-grabbing" : "cursor-grab") : "cursor-default"
        }`}
        style={backdropStyle}
      >
        {!imageUrl && (
          <div className="rounded-2xl border border-white/15 bg-black/75 p-6 text-center text-white backdrop-blur">
            <p className="text-sm font-semibold">Visualizador e Inspetor de Arte DTF</p>
            <p className="mt-1 text-xs text-zinc-400">
              Clique em <strong>Abrir arte</strong> acima para inspecionar um arquivo PNG/JPG/WebP com zoom
              de até 1000%.
            </p>
          </div>
        )}

        {imageUrl && (
          <div
            style={{
              transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
              transformOrigin: "center center",
              willChange: "transform",
            }}
          >
            <canvas
              ref={displayCanvasRef}
              className="block select-none"
              style={{
                imageRendering: pixelated ? "pixelated" : "auto",
                boxShadow: "0 12px 40px rgba(0,0,0,0.35)",
              }}
            />
          </div>
        )}

        {/* Indicador sutil de inspeção ativa */}
        {imgSize && (inspectionMode !== "original" || processing) && (
          <div className="pointer-events-none absolute left-3 top-3 rounded-full bg-black/80 px-3 py-1 text-[11px] font-medium text-white backdrop-blur">
            {processing
              ? "Analisando pixels…"
              : inspectionMode === "semitransparent"
                ? `Semitransparências (magenta): ${stats.semiCount.toLocaleString("pt-BR")} px`
                : `Áreas finas < 2–3px (amarelo): ${stats.thinCount.toLocaleString("pt-BR")} px`}
          </div>
        )}

        {/* Nome + dimensões */}
        {imgSize && (
          <div className="pointer-events-none absolute bottom-4 left-4 hidden rounded-full bg-black/70 px-3 py-1 text-[11px] text-zinc-200 backdrop-blur sm:block">
            {imageName} · {imgSize.w}×{imgSize.h}px
            {pixelated ? " · Nitidez 1:1 (Pixelated)" : ""}
          </div>
        )}

        {/* Controle Flutuante de Zoom (Canto Inferior Direito) */}
        <div className="absolute bottom-4 right-4 z-30 flex items-center gap-1 rounded-full bg-white/95 px-2 py-1 text-zinc-900 shadow-lg backdrop-blur">
          <button
            type="button"
            onClick={() => applyZoomAtPoint(zoom / 1.25)}
            aria-label="Diminuir zoom"
            className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-zinc-200 active:scale-95"
          >
            <Minus className="h-4 w-4" />
          </button>
          <span className="min-w-[52px] text-center font-mono text-xs font-bold text-zinc-900">
            {zoomPercent}%
          </span>
          <button
            type="button"
            onClick={() => applyZoomAtPoint(zoom * 1.25)}
            aria-label="Aumentar zoom"
            className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-zinc-200 active:scale-95"
          >
            <Plus className="h-4 w-4" />
          </button>
          <div className="mx-0.5 h-5 w-px bg-zinc-300" />
          <button
            type="button"
            onClick={() => imgSize && fitToScreen(imgSize.w, imgSize.h)}
            aria-label="Ajustar à tela"
            title="Reset / Ajustar à tela"
            className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-zinc-200 active:scale-95"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

import { RotateCcw, SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DEFAULT_COVERFLOW_CONFIG, type CoverflowConfig } from "@/lib/gallery-types";

interface CoverflowSettingsPanelProps {
  config: CoverflowConfig;
  onChange: (patch: Partial<CoverflowConfig>) => void;
  onReset: () => void;
  onClose?: () => void;
}

function RangeControl({
  label,
  value,
  min,
  max,
  step = 1,
  unit = "",
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  onChange: (val: number) => void;
}) {
  return (
    <label className="block space-y-1">
      <div className="flex items-center justify-between text-xs">
        <span className="text-zinc-300">{label}</span>
        <span className="font-mono text-zinc-400">
          {value}
          {unit}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-1.5 w-full cursor-pointer accent-[#ea011a]"
      />
    </label>
  );
}

export function CoverflowSettingsPanel({
  config,
  onChange,
  onReset,
  onClose,
}: CoverflowSettingsPanelProps) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#0d0e13] p-5 text-white shadow-2xl">
      <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-[#ea011a]" />
          <h3 className="text-sm font-semibold">Configurações do 3D Coverflow</h3>
        </div>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onReset}
            className="h-8 gap-1.5 border-white/15 bg-white/5 text-xs text-zinc-200 hover:bg-white/10"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Restaurar padrão
          </Button>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <RangeControl
          label="Altura da galeria"
          value={config.galleryHeight}
          min={340}
          max={800}
          step={10}
          unit="px"
          onChange={(galleryHeight) => onChange({ galleryHeight })}
        />
        <RangeControl
          label="Largura dos cartões"
          value={config.cardWidth}
          min={180}
          max={500}
          step={10}
          unit="px"
          onChange={(cardWidth) => onChange({ cardWidth })}
        />
        <RangeControl
          label="Espaçamento entre imagens"
          value={config.cardSpacing}
          min={25}
          max={220}
          step={5}
          unit="px"
          onChange={(cardSpacing) => onChange({ cardSpacing })}
        />
        <RangeControl
          label="Perspectiva 3D"
          value={config.perspective}
          min={600}
          max={2200}
          step={50}
          unit="px"
          onChange={(perspective) => onChange({ perspective })}
        />
        <RangeControl
          label="Inclinação das laterais"
          value={config.sideTiltDeg}
          min={0}
          max={70}
          step={1}
          unit="°"
          onChange={(sideTiltDeg) => onChange({ sideTiltDeg })}
        />
        <RangeControl
          label="Profundidade do efeito"
          value={config.depthOffset}
          min={40}
          max={360}
          step={10}
          unit="px"
          onChange={(depthOffset) => onChange({ depthOffset })}
        />
        <RangeControl
          label="Velocidade da animação"
          value={config.animationSpeedMs}
          min={180}
          max={900}
          step={20}
          unit="ms"
          onChange={(animationSpeedMs) => onChange({ animationSpeedMs })}
        />
        <RangeControl
          label="Imagens laterais visíveis"
          value={config.visibleSideCount}
          min={1}
          max={5}
          step={1}
          onChange={(visibleSideCount) => onChange({ visibleSideCount })}
        />
        <RangeControl
          label="Intervalo do Autoplay"
          value={config.autoplayIntervalMs}
          min={1500}
          max={10000}
          step={250}
          unit="ms"
          onChange={(autoplayIntervalMs) => onChange({ autoplayIntervalMs })}
        />
        <RangeControl
          label="Arredondamento dos cartões"
          value={config.cardRadius}
          min={0}
          max={36}
          step={2}
          unit="px"
          onChange={(cardRadius) => onChange({ cardRadius })}
        />

        <div className="space-y-1">
          <span className="text-xs text-zinc-300">Direção do Autoplay</span>
          <select
            value={config.autoplayDirection}
            onChange={(e) =>
              onChange({ autoplayDirection: e.target.value as CoverflowConfig["autoplayDirection"] })
            }
            className="h-9 w-full rounded-md border border-white/15 bg-black/60 px-2.5 text-xs text-white"
          >
            <option value="forward">Avançar (esquerda → direita)</option>
            <option value="backward">Voltar (direita → esquerda)</option>
          </select>
        </div>

        <div className="space-y-1">
          <span className="text-xs text-zinc-300">Posição dos títulos</span>
          <select
            value={config.titlePosition}
            onChange={(e) =>
              onChange({ titlePosition: e.target.value as CoverflowConfig["titlePosition"] })
            }
            className="h-9 w-full rounded-md border border-white/15 bg-black/60 px-2.5 text-xs text-white"
          >
            <option value="bottom">Rodapé da galeria</option>
            <option value="overlay">Sobreposto no cartão</option>
            <option value="top">Topo do cartão</option>
          </select>
        </div>

        <div className="space-y-1">
          <span className="text-xs text-zinc-300">Tipografia dos títulos</span>
          <select
            value={config.titleFont}
            onChange={(e) =>
              onChange({ titleFont: e.target.value as CoverflowConfig["titleFont"] })
            }
            className="h-9 w-full rounded-md border border-white/15 bg-black/60 px-2.5 text-xs text-white"
          >
            <option value="sans">Moderna (Sans)</option>
            <option value="display">Destaque (Display)</option>
            <option value="mono">Técnica (Mono)</option>
          </select>
        </div>

        <div className="space-y-1">
          <span className="text-xs text-zinc-300">Bordas e sombras</span>
          <select
            value={config.cardBorderAndShadow}
            onChange={(e) =>
              onChange({
                cardBorderAndShadow: e.target.value as CoverflowConfig["cardBorderAndShadow"],
              })
            }
            className="h-9 w-full rounded-md border border-white/15 bg-black/60 px-2.5 text-xs text-white"
          >
            <option value="neon">Neon DTFLEXPRO</option>
            <option value="glass">Vidro Escuro</option>
            <option value="minimal">Minimalista</option>
            <option value="none">Sem bordas</option>
          </select>
        </div>

        <div className="space-y-1">
          <span className="text-xs text-zinc-300">Enquadramento (object-fit)</span>
          <select
            value={config.objectFit}
            onChange={(e) => onChange({ objectFit: e.target.value as CoverflowConfig["objectFit"] })}
            className="h-9 w-full rounded-md border border-white/15 bg-black/60 px-2.5 text-xs text-white"
          >
            <option value="contain">Proporção original (Contain)</option>
            <option value="cover">Preencher cartão (Cover)</option>
          </select>
        </div>

        <div className="space-y-1">
          <span className="text-xs text-zinc-300">Cor do fundo</span>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={config.backgroundColor}
              onChange={(e) => onChange({ backgroundColor: e.target.value })}
              className="h-9 w-12 cursor-pointer rounded border border-white/15 bg-transparent"
            />
            <span className="font-mono text-xs text-zinc-400">{config.backgroundColor}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 sm:col-span-2 lg:col-span-3">
          <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-zinc-200">
            <input
              type="checkbox"
              checked={config.autoplay}
              onChange={(e) => onChange({ autoplay: e.target.checked })}
              className="accent-[#ea011a]"
            />
            Autoplay ativado
          </label>
          <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-zinc-200">
            <input
              type="checkbox"
              checked={config.loop}
              onChange={(e) => onChange({ loop: e.target.checked })}
              className="accent-[#ea011a]"
            />
            Loop infinito
          </label>
          <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-zinc-200">
            <input
              type="checkbox"
              checked={config.showTitles}
              onChange={(e) => onChange({ showTitles: e.target.checked })}
              className="accent-[#ea011a]"
            />
            Exibir títulos
          </label>
        </div>
      </div>

      <p className="mt-3 text-[11px] text-zinc-500">
        Padrão: {DEFAULT_COVERFLOW_CONFIG.perspective}px perspectiva, {DEFAULT_COVERFLOW_CONFIG.sideTiltDeg}° inclinação.
      </p>
    </div>
  );
}

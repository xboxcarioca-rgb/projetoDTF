import { useEffect, useMemo, useState } from "react";
import brazilMap from "@svg-maps/brazil";
import { ArrowLeft, MapPin, MessageCircle, Minus, Plus, RotateCcw, Trash2, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

export interface DtfPartner {
  id: string;
  company: string;
  whatsapp: string;
  state: string;
  city: string;
  services: string;
  isDefault?: boolean;
}

type Region = "Todos" | "Norte" | "Nordeste" | "Centro-Oeste" | "Sudeste" | "Sul";

const STORAGE_KEY = "dtflexpro_amigos_parceiros_v1";

const STATE_META: Record<string, { name: string; region: Exclude<Region, "Todos">; cx: number; cy: number }> = {
  AC: { name: "Acre", region: "Norte", cx: 70, cy: 235 },
  AL: { name: "Alagoas", region: "Nordeste", cx: 575, cy: 230 },
  AP: { name: "Amapá", region: "Norte", cx: 345, cy: 65 },
  AM: { name: "Amazonas", region: "Norte", cx: 165, cy: 145 },
  BA: { name: "Bahia", region: "Nordeste", cx: 495, cy: 280 },
  CE: { name: "Ceará", region: "Nordeste", cx: 540, cy: 165 },
  DF: { name: "Distrito Federal", region: "Centro-Oeste", cx: 408, cy: 330 },
  ES: { name: "Espírito Santo", region: "Sudeste", cx: 512, cy: 392 },
  GO: { name: "Goiás", region: "Centro-Oeste", cx: 375, cy: 345 },
  MA: { name: "Maranhão", region: "Nordeste", cx: 455, cy: 165 },
  MT: { name: "Mato Grosso", region: "Centro-Oeste", cx: 280, cy: 295 },
  MS: { name: "Mato Grosso do Sul", region: "Centro-Oeste", cx: 295, cy: 405 },
  MG: { name: "Minas Gerais", region: "Sudeste", cx: 455, cy: 380 },
  PA: { name: "Pará", region: "Norte", cx: 335, cy: 155 },
  PB: { name: "Paraíba", region: "Nordeste", cx: 585, cy: 196 },
  PR: { name: "Paraná", region: "Sul", cx: 345, cy: 478 },
  PE: { name: "Pernambuco", region: "Nordeste", cx: 565, cy: 213 },
  PI: { name: "Piauí", region: "Nordeste", cx: 490, cy: 200 },
  RJ: { name: "Rio de Janeiro", region: "Sudeste", cx: 472, cy: 440 },
  RN: { name: "Rio Grande do Norte", region: "Nordeste", cx: 585, cy: 173 },
  RS: { name: "Rio Grande do Sul", region: "Sul", cx: 315, cy: 565 },
  RO: { name: "Rondônia", region: "Norte", cx: 155, cy: 265 },
  RR: { name: "Roraima", region: "Norte", cx: 210, cy: 50 },
  SC: { name: "Santa Catarina", region: "Sul", cx: 360, cy: 515 },
  SP: { name: "São Paulo", region: "Sudeste", cx: 390, cy: 440 },
  SE: { name: "Sergipe", region: "Nordeste", cx: 560, cy: 248 },
  TO: { name: "Tocantins", region: "Norte", cx: 405, cy: 235 },
};

const INITIAL_PARTNERS: DtfPartner[] = [
  {
    id: "seed-sp",
    company: "DTFLEXPRO Matriz SP",
    whatsapp: "5511943152441",
    state: "SP",
    city: "São Paulo",
    services: "Impressão DTF, Metro corrido, Halftone 300 DPI",
    isDefault: true,
  },
  {
    id: "seed-rj",
    company: "Carioca Print DTF",
    whatsapp: "5521999990001",
    state: "RJ",
    city: "Rio de Janeiro",
    services: "DTF Têxtil, Camisetas personalizadas",
    isDefault: true,
  },
  {
    id: "seed-mg",
    company: "Minas Transfer DTF",
    whatsapp: "5531999990002",
    state: "MG",
    city: "Belo Horizonte",
    services: "Impressão DTF e UV DTF",
    isDefault: true,
  },
  {
    id: "seed-ba",
    company: "Bahia Estampas DTF",
    whatsapp: "5571999990003",
    state: "BA",
    city: "Salvador",
    services: "DTF Metro corrido e aplicação",
    isDefault: true,
  },
  {
    id: "seed-pr",
    company: "Sul Brasil DTF",
    whatsapp: "5541999990004",
    state: "PR",
    city: "Curitiba",
    services: "DTF Profissional e uniformes",
    isDefault: true,
  },
];

function cleanPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (!digits) return "";
  return digits.startsWith("55") ? digits : `55${digits}`;
}

export function AmigosParceiros({ onClose }: { onClose?: () => void }) {
  const [partners, setPartners] = useState<DtfPartner[]>(INITIAL_PARTNERS);
  const [selectedUf, setSelectedUf] = useState<string>("SP");
  const [selectedCity, setSelectedCity] = useState<string>("Todas");
  const [regionFilter, setRegionFilter] = useState<Region>("Todos");
  const [zoom, setZoom] = useState<number>(1);
  const [showForm, setShowForm] = useState(false);

  const [company, setCompany] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [stateUf, setStateUf] = useState("SP");
  const [city, setCity] = useState("");
  const [services, setServices] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as DtfPartner[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setPartners(parsed);
        }
      }
    } catch {}
  }, []);

  const persist = (next: DtfPartner[]) => {
    setPartners(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {}
  };

  const partnersByState = useMemo(() => {
    const map = new Map<string, DtfPartner[]>();
    for (const p of partners) {
      const arr = map.get(p.state) || [];
      arr.push(p);
      map.set(p.state, arr);
    }
    return map;
  }, [partners]);

  const statePartners = partnersByState.get(selectedUf) || [];
  const availableCities = useMemo(() => {
    const set = new Set<string>();
    for (const p of statePartners) {
      if (p.city) set.add(p.city);
    }
    return Array.from(set).sort();
  }, [statePartners]);

  const filteredPartners =
    selectedCity === "Todas"
      ? statePartners
      : statePartners.filter((p) => p.city === selectedCity);

  const selectedMeta = STATE_META[selectedUf];

  function handleSelectState(uf: string) {
    setSelectedUf(uf);
    setSelectedCity("Todas");
  }

  function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    const digits = cleanPhone(whatsapp);
    if (!company.trim() || digits.length < 12 || !services.trim()) {
      toast.error("Preencha o nome da empresa, WhatsApp com DDD e serviços.");
      return;
    }
    const created: DtfPartner = {
      id: `p-${Date.now()}`,
      company: company.trim(),
      whatsapp: digits,
      state: stateUf,
      city: city.trim() || STATE_META[stateUf]?.name || stateUf,
      services: services.trim(),
    };
    const next = [created, ...partners];
    persist(next);
    setSelectedUf(stateUf);
    setSelectedCity("Todas");
    setCompany("");
    setWhatsapp("");
    setCity("");
    setServices("");
    setShowForm(false);
    toast.success(`Empresa cadastrada! O estado ${stateUf} já está pulsando no mapa.`);
  }

  function handleRemove(id: string) {
    persist(partners.filter((p) => p.id !== id));
  }

  const content = (
    <section
      id="amigos-parceiros"
      className="relative overflow-hidden border-b border-border/60 py-14"
      style={{
        backgroundColor: "#060608",
        backgroundImage:
          "radial-gradient(circle at 50% 42%, rgba(234, 1, 26, 0.14), transparent 58%), linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)",
        backgroundSize: "100% 100%, 36px 36px, 36px 36px",
      }}
    >
      <div className="mx-auto max-w-6xl px-4">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#ea011a]/40 bg-[#ea011a]/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[#ff4d5a]">
            <Users className="h-3.5 w-3.5" />
            Amigos Parceiros
          </div>
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            MAPA DE <span className="text-[#ea011a]">PARCEIROS</span> - BRASIL
          </h2>
          <p className="mt-2 text-sm text-zinc-400">
            Clique no estado no mapa para ver os parceiros cadastrados e chamar direto no WhatsApp
          </p>
        </div>

        {/* Region Filters + Register CTA */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {(["Todos", "Sudeste", "Sul", "Nordeste", "Centro-Oeste", "Norte"] as Region[]).map((reg) => (
              <button
                key={reg}
                type="button"
                onClick={() => setRegionFilter(reg)}
                className={`rounded-md border px-3 py-1.5 text-xs font-medium transition ${
                  regionFilter === reg
                    ? "border-[#ea011a] bg-[#ea011a] text-white"
                    : "border-white/10 bg-black/50 text-zinc-300 hover:border-white/30"
                }`}
              >
                {reg}
              </button>
            ))}
          </div>

          <Button
            type="button"
            onClick={() => setShowForm((v) => !v)}
            className="gap-2 bg-[#ea011a] font-semibold text-white hover:bg-[#c80015]"
          >
            <Plus className="h-4 w-4" />
            {showForm ? "Fechar cadastro" : "Cadastrar minha empresa DTF"}
          </Button>
        </div>

        {/* Partner Registration Form */}
        {showForm && (
          <form
            onSubmit={handleRegister}
            className="mb-8 grid gap-3 rounded-xl border border-[#ea011a]/30 bg-black/80 p-5 shadow-2xl backdrop-blur sm:grid-cols-2 lg:grid-cols-5"
          >
            <div>
              <label className="mb-1 block text-xs text-zinc-400">Empresa DTF *</label>
              <Input
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Ex: Estamparia Silva"
                required
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-zinc-400">WhatsApp (com DDD) *</label>
              <Input
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="(11) 99999-9999"
                required
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-zinc-400">Estado (UF) *</label>
              <select
                value={stateUf}
                onChange={(e) => setStateUf(e.target.value)}
                className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm text-foreground"
              >
                {Object.entries(STATE_META).map(([uf, info]) => (
                  <option key={uf} value={uf}>
                    {uf} — {info.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs text-zinc-400">Cidade</label>
              <Input
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Ex: Campinas"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-zinc-400">Serviços DTF *</label>
              <Input
                value={services}
                onChange={(e) => setServices(e.target.value)}
                placeholder="DTF metro, camisas..."
                required
              />
            </div>
            <div className="flex justify-end sm:col-span-2 lg:col-span-5">
              <Button type="submit" className="bg-[#25D366] font-semibold text-white hover:bg-[#1ebe57]">
                Salvar e pulsar no mapa
              </Button>
            </div>
          </form>
        )}

        {/* Interactive Glowing Red Brazil Map */}
        <div className="relative flex min-h-[440px] items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-black/50 p-4">
          {/* Zoom Controls */}
          <div className="absolute left-4 top-4 z-10 flex flex-col gap-1.5">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.6, +(z + 0.15).toFixed(2)))}
              className="flex h-8 w-8 items-center justify-center rounded border border-white/15 bg-black/80 text-zinc-200 hover:border-[#ea011a]"
              title="Aumentar zoom"
            >
              <Plus className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.85, +(z - 0.15).toFixed(2)))}
              className="flex h-8 w-8 items-center justify-center rounded border border-white/15 bg-black/80 text-zinc-200 hover:border-[#ea011a]"
              title="Diminuir zoom"
            >
              <Minus className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setZoom(1)}
              className="flex h-8 w-8 items-center justify-center rounded border border-white/15 bg-black/80 text-zinc-200 hover:border-[#ea011a]"
              title="Resetar zoom"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>

          <div
            className="w-full max-w-[520px] transition-transform duration-200"
            style={{ transform: `scale(${zoom})`, aspectRatio: "613 / 639" }}
          >
            <svg
              viewBox={brazilMap.viewBox}
              className="block h-full w-full min-h-[300px] select-none"
              style={{ filter: "drop-shadow(0 0 18px rgba(234, 1, 26, 0.35))" }}
              role="img"
              aria-label="Mapa do Brasil Amigos Parceiros"
            >
              {brazilMap.locations.map((loc: { id: string; name: string; path: string }) => {
                const uf = loc.id.toUpperCase();
                const meta = STATE_META[uf];
                const matchesRegion = regionFilter === "Todos" || meta?.region === regionFilter;
                const count = partnersByState.get(uf)?.length || 0;
                const isSelected = selectedUf === uf;

                return (
                  <g
                    key={uf}
                    onClick={() => handleSelectState(uf)}
                    className="cursor-pointer transition-opacity"
                    style={{ opacity: matchesRegion ? 1 : 0.22 }}
                  >
                    <path
                      d={loc.path}
                      fill={
                        isSelected
                          ? "rgba(234, 1, 26, 0.55)"
                          : count > 0
                            ? "rgba(234, 1, 26, 0.24)"
                            : "rgba(35, 8, 12, 0.55)"
                      }
                      stroke={isSelected ? "#ff4d5a" : "#ea011a"}
                      strokeWidth={isSelected ? 1.8 : 0.9}
                    />
                    {meta && (
                      <>
                        <text
                          x={meta.cx}
                          y={meta.cy}
                          textAnchor="middle"
                          dominantBaseline="central"
                          fill="#f5f5f5"
                          fontSize="11"
                          fontWeight="600"
                          className="pointer-events-none"
                        >
                          {uf}
                        </text>
                        {count > 0 && (
                          <g className="pointer-events-none">
                            <circle cx={meta.cx + 12} cy={meta.cy - 9} r="6" fill="#ea011a" opacity="0.45">
                              <animate attributeName="r" values="4;11;4" dur="1.8s" repeatCount="indefinite" />
                              <animate attributeName="opacity" values="0.75;0;0.75" dur="1.8s" repeatCount="indefinite" />
                            </circle>
                            <circle cx={meta.cx + 12} cy={meta.cy - 9} r="3.5" fill="#ff3b4e" stroke="#ffffff" strokeWidth="0.8" />
                          </g>
                        )}
                      </>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Below the Map: State & City Filter + Partner Contact Cards */}
        <div className="mt-6 rounded-xl border border-white/10 bg-black/75 p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-[#ea011a]" />
              <div>
                <h3 className="text-lg font-semibold text-white">
                  {selectedMeta?.name || selectedUf} ({selectedUf})
                </h3>
                <p className="text-xs text-zinc-400">
                  Selecione o estado e a cidade para ver os contatos cadastrados
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <select
                aria-label="Escolher Estado"
                value={selectedUf}
                onChange={(e) => handleSelectState(e.target.value)}
                className="h-9 rounded-md border border-white/15 bg-zinc-950 px-3 text-sm text-zinc-100"
              >
                {Object.entries(STATE_META).map(([uf, info]) => (
                  <option key={uf} value={uf}>
                    {uf} — {info.name}
                  </option>
                ))}
              </select>

              <select
                aria-label="Escolher Cidade"
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="h-9 rounded-md border border-white/15 bg-zinc-950 px-3 text-sm text-zinc-100"
              >
                <option value="Todas">Todas as cidades</option>
                {availableCities.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {filteredPartners.length === 0 ? (
            <div className="py-6 text-center">
              <p className="text-sm text-zinc-400">
                Nenhum parceiro cadastrado em <strong className="text-white">{selectedMeta?.name}</strong> ainda.
              </p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="mt-3 border-[#ea011a]/50 text-white hover:bg-[#ea011a]/20"
                onClick={() => {
                  setStateUf(selectedUf);
                  setShowForm(true);
                }}
              >
                Cadastrar empresa em {selectedUf}
              </Button>
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {filteredPartners.map((p) => {
                const waText = encodeURIComponent(
                  `Olá ${p.company}! Vi seu contato no mapa Amigos Parceiros da DTFLEXPRO e gostaria de um orçamento de DTF.`,
                );
                return (
                  <div
                    key={p.id}
                    className="flex flex-col justify-between gap-3 rounded-lg border border-white/10 bg-zinc-950/90 p-4"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div className="font-semibold text-white">{p.company}</div>
                        {!p.isDefault && (
                          <button
                            type="button"
                            onClick={() => handleRemove(p.id)}
                            className="text-zinc-500 hover:text-[#ea011a]"
                            title="Remover cadastro"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                      <div className="mt-0.5 text-xs text-zinc-400">
                        {p.city} · {p.state}
                      </div>
                      <p className="mt-2 text-xs text-zinc-300">{p.services}</p>
                    </div>
                    <a
                      href={`https://wa.me/${p.whatsapp}?text=${waText}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-9 items-center justify-center gap-2 rounded-md bg-[#25D366] px-3 text-xs font-semibold text-white transition hover:bg-[#1ebe57]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Chamar no WhatsApp ({p.whatsapp.replace(/^55/, "")})
                    </a>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );

  if (onClose) {
    return (
      <div className="fixed inset-0 z-[110] flex flex-col overflow-hidden bg-[#060608]">
        <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-2 border-b border-white/10 bg-black px-2 py-2 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:px-4">
          <Button variant="outline" size="sm" className="h-11 gap-1 font-semibold sm:h-9" onClick={onClose}>
            <ArrowLeft className="h-4 w-4" />
            Voltar para ferramenta
          </Button>
          <span className="min-w-0 truncate text-right text-sm text-zinc-400 sm:text-center">
            Amigos Parceiros · Brasil
          </span>
          <div className="hidden w-20 sm:block" />
        </div>
        <div className="flex-1 overflow-y-auto">{content}</div>
      </div>
    );
  }

  return content;
}

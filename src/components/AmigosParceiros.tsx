import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, MapPin, MessageCircle, Plus, Trash2, Users } from "lucide-react";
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

const STORAGE_KEY = "dtflexpro_amigos_parceiros_v1";

const BRAZIL_STATES: { uf: string; name: string; col: number; row: number }[] = [
  { uf: "RR", name: "Roraima", col: 2, row: 0 },
  { uf: "AP", name: "Amapá", col: 4, row: 0 },
  { uf: "AM", name: "Amazonas", col: 1, row: 1 },
  { uf: "PA", name: "Pará", col: 3, row: 1 },
  { uf: "MA", name: "Maranhão", col: 5, row: 1 },
  { uf: "CE", name: "Ceará", col: 6, row: 1 },
  { uf: "RN", name: "Rio Grande do Norte", col: 7, row: 1 },
  { uf: "AC", name: "Acre", col: 0, row: 2 },
  { uf: "RO", name: "Rondônia", col: 1, row: 2 },
  { uf: "TO", name: "Tocantins", col: 4, row: 2 },
  { uf: "PI", name: "Piauí", col: 5, row: 2 },
  { uf: "PB", name: "Paraíba", col: 7, row: 2 },
  { uf: "PE", name: "Pernambuco", col: 6, row: 2 },
  { uf: "MT", name: "Mato Grosso", col: 2, row: 3 },
  { uf: "GO", name: "Goiás", col: 3, row: 3 },
  { uf: "DF", name: "Distrito Federal", col: 4, row: 3 },
  { uf: "BA", name: "Bahia", col: 5, row: 3 },
  { uf: "AL", name: "Alagoas", col: 7, row: 3 },
  { uf: "SE", name: "Sergipe", col: 6, row: 3 },
  { uf: "MS", name: "Mato Grosso do Sul", col: 2, row: 4 },
  { uf: "MG", name: "Minas Gerais", col: 4, row: 4 },
  { uf: "ES", name: "Espírito Santo", col: 5, row: 4 },
  { uf: "SP", name: "São Paulo", col: 3, row: 5 },
  { uf: "RJ", name: "Rio de Janeiro", col: 4, row: 5 },
  { uf: "PR", name: "Paraná", col: 2, row: 6 },
  { uf: "SC", name: "Santa Catarina", col: 3, row: 6 },
  { uf: "RS", name: "Rio Grande do Sul", col: 2, row: 7 },
];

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
    services: "DTF Têxtil, Camisetas personalizadas, Estampas",
    isDefault: true,
  },
  {
    id: "seed-mg",
    company: "Minas Transfer DTF",
    whatsapp: "5531999990002",
    state: "MG",
    city: "Belo Horizonte",
    services: "Impressão DTF e UV DTF, Atacado e varejo",
    isDefault: true,
  },
  {
    id: "seed-ba",
    company: "Bahia Estampas DTF",
    whatsapp: "5571999990003",
    state: "BA",
    city: "Salvador",
    services: "DTF Metro corrido, Recorte e aplicação",
    isDefault: true,
  },
  {
    id: "seed-pr",
    company: "Sul Brasil DTF",
    whatsapp: "5541999990004",
    state: "PR",
    city: "Curitiba",
    services: "DTF Profissional, Uniformes e brindes",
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

  const countByState = useMemo(() => {
    const map = new Map<string, DtfPartner[]>();
    for (const p of partners) {
      const arr = map.get(p.state) || [];
      arr.push(p);
      map.set(p.state, arr);
    }
    return map;
  }, [partners]);

  const activeList = countByState.get(selectedUf) || [];
  const selectedStateInfo = BRAZIL_STATES.find((s) => s.uf === selectedUf);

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
      city: city.trim() || stateUf,
      services: services.trim(),
    };
    const next = [created, ...partners];
    persist(next);
    setSelectedUf(stateUf);
    setCompany("");
    setWhatsapp("");
    setCity("");
    setServices("");
    setShowForm(false);
    toast.success(`Empresa cadastrada! O estado ${stateUf} já está pulsando no mapa.`);
  }

  function handleRemove(id: string) {
    const next = partners.filter((p) => p.id !== id);
    persist(next);
  }

  const content = (
    <section id="amigos-parceiros" className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand">
              <Users className="h-3.5 w-3.5" />
              Amigos Parceiros
            </div>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Mapa de Parceiros DTF pelo Brasil
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
              Clique em um estado pulsando no mapa para falar direto no WhatsApp com empresas DTF parceiras, ou cadastre sua própria empresa gratuitamente.
            </p>
          </div>
          <Button
            type="button"
            onClick={() => setShowForm((v) => !v)}
            className="gap-2 bg-brand font-semibold text-white hover:bg-brand/90"
          >
            <Plus className="h-4 w-4" />
            {showForm ? "Fechar cadastro" : "Cadastrar minha empresa DTF"}
          </Button>
        </div>

        {showForm && (
          <form
            onSubmit={handleRegister}
            className="mb-8 grid gap-3 rounded-xl border border-border bg-card p-5 shadow-lg sm:grid-cols-2 lg:grid-cols-5"
          >
            <div className="lg:col-span-1">
              <label className="mb-1 block text-xs font-medium text-muted-foreground">Empresa DTF *</label>
              <Input
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Ex: Estamparia Silva"
                required
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-muted-foreground">WhatsApp (com DDD) *</label>
              <Input
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="(11) 99999-9999"
                required
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-muted-foreground">Estado (UF) *</label>
              <select
                value={stateUf}
                onChange={(e) => setStateUf(e.target.value)}
                className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm text-foreground"
              >
                {BRAZIL_STATES.map((s) => (
                  <option key={s.uf} value={s.uf}>
                    {s.uf} — {s.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-muted-foreground">Cidade</label>
              <Input
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Ex: Campinas"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-muted-foreground">Serviços DTF *</label>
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

        <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:items-start">
          {/* Interactive Pulsing Brazil Map */}
          <div className="rounded-xl border border-border bg-card/80 p-5">
            <div className="mb-3 flex items-center justify-between text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5 font-medium text-foreground">
                <MapPin className="h-4 w-4 text-brand" />
                Brasil · {partners.length} {partners.length === 1 ? "parceiro ativo" : "parceiros ativos"}
              </span>
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-2.5 animate-pulse rounded-full bg-[#25D366]" />
                Estado com parceiros
              </span>
            </div>

            <div
              className="mx-auto grid max-w-[440px] grid-cols-8 gap-1.5 py-2"
              role="region"
              aria-label="Mapa de estados Amigos Parceiros"
            >
              {BRAZIL_STATES.map((st) => {
                const count = countByState.get(st.uf)?.length || 0;
                const hasPartners = count > 0;
                const isSelected = selectedUf === st.uf;
                return (
                  <button
                    key={st.uf}
                    type="button"
                    onClick={() => setSelectedUf(st.uf)}
                    title={`${st.name} (${count} parceiro${count === 1 ? "" : "s"})`}
                    style={{ gridColumnStart: st.col + 1, gridRowStart: st.row + 1 }}
                    className={`relative flex h-10 flex-col items-center justify-center rounded-md border text-[11px] font-semibold transition-all ${
                      isSelected
                        ? "border-brand bg-brand text-white shadow-lg scale-105 z-10"
                        : hasPartners
                          ? "border-[#25D366]/60 bg-[#25D366]/15 text-foreground hover:border-[#25D366]"
                          : "border-border/60 bg-secondary/40 text-muted-foreground hover:border-border"
                    }`}
                  >
                    {hasPartners && (
                      <span className="pointer-events-none absolute -right-1 -top-1 flex h-3 w-3">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-75" />
                        <span className="relative inline-flex h-3 w-3 rounded-full bg-[#25D366]" />
                      </span>
                    )}
                    <span>{st.uf}</span>
                    {hasPartners && <span className="text-[9px] leading-none opacity-85">{count}</span>}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected State Contacts List */}
          <div className="rounded-xl border border-border bg-card/80 p-5">
            <div className="mb-4 flex items-center justify-between border-b border-border pb-3">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-brand">
                  Estado selecionado
                </div>
                <h3 className="text-lg font-semibold text-foreground">
                  {selectedStateInfo?.name} ({selectedUf})
                </h3>
              </div>
              <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                {activeList.length} {activeList.length === 1 ? "empresa" : "empresas"}
              </span>
            </div>

            {activeList.length === 0 ? (
              <div className="py-8 text-center">
                <p className="text-sm text-muted-foreground">
                  Ainda não há parceiros cadastrados em <strong>{selectedStateInfo?.name}</strong>.
                </p>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="mt-3"
                  onClick={() => {
                    setStateUf(selectedUf);
                    setShowForm(true);
                  }}
                >
                  Cadastrar empresa em {selectedUf}
                </Button>
              </div>
            ) : (
              <div className="flex max-h-[340px] flex-col gap-3 overflow-y-auto pr-1">
                {activeList.map((p) => {
                  const waText = encodeURIComponent(
                    `Olá ${p.company}! Vi seu contato no mapa Amigos Parceiros da DTFLEXPRO e gostaria de um orçamento de DTF.`,
                  );
                  return (
                    <div
                      key={p.id}
                      className="flex flex-col gap-2 rounded-lg border border-border/80 bg-background/70 p-3.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="font-semibold text-foreground">{p.company}</div>
                          <div className="text-xs text-muted-foreground">
                            {p.city} · {p.state}
                          </div>
                        </div>
                        {!p.isDefault && (
                          <button
                            type="button"
                            onClick={() => handleRemove(p.id)}
                            className="text-muted-foreground hover:text-destructive"
                            title="Remover cadastro"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground">{p.services}</p>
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
      </div>
    </section>
  );

  if (onClose) {
    return (
      <div className="fixed inset-0 z-[110] flex flex-col overflow-hidden bg-background">
        <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-2 border-b px-2 py-2 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:px-4">
          <Button variant="outline" size="sm" className="h-11 gap-1 font-semibold sm:h-9" onClick={onClose}>
            <ArrowLeft className="h-4 w-4" />
            Voltar para ferramenta
          </Button>
          <span className="min-w-0 truncate text-right text-sm text-muted-foreground sm:text-center">
            Amigos Parceiros · Rede DTF
          </span>
          <div className="hidden w-20 sm:block" />
        </div>
        <div className="flex-1 overflow-y-auto">{content}</div>
      </div>
    );
  }

  return content;
}

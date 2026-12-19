import crypto from "node:crypto";
import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { fetchGoogleDriveFileBytes } from "@/lib/gallery-drive.server";
import { fetchTelegramMediaBytes } from "@/lib/gallery-telegram.server";
import { AI_CATEGORIES } from "@/lib/gallery-types";

export function isGalleryAIConfigured(): boolean {
  return Boolean(process.env.GEMINI_API_KEY || process.env.LOVABLE_API_KEY);
}

interface AiClassification {
  category: string;
  characterName: string;
  isShirtPrint: boolean;
  subject: string;
  tags: string[];
  visualSignature: string;
}

const SYSTEM_PROMPT = `Você é um organizador visual especialista em ESTAMPAS PARA CAMISAS (DTF, DTG e sublimação), com foco em cultura Geek, Anime, Super-Heróis, Games e Streetwear.
Analise a imagem e classifique em EXATAMENTE uma das categorias abaixo:
${AI_CATEGORIES.join(", ")}.

REGRAS OBRIGATÓRIAS:
1. Identifique se a imagem é uma ESTAMPA PARA CAMISA (isShirtPrint: true/false).
2. Identifique o NOME DO PERSONAGEM (se houver personagem fictício/anime/game/herói, ex: "Goku", "Naruto", "Homem-Aranha", "Sonic", "Batman", "Luffy"). Se não houver personagem específico, use o tema principal (ex: "Caveira Neon", "Tipografia Urban").
3. NUNCA use reconhecimento facial para identificar pessoas reais; trate apenas personagens fictícios/ilustrações ou contexto genérico.
4. Responda APENAS com JSON válido no formato:
{"isShirtPrint":true,"category":"Anime / Mangá","characterName":"Goku","subject":"Goku Super Saiyajin - Estampa Camisa","tags":["goku","dragon ball","anime","camisa","estampa"],"visualSignature":"resumo visual objetivo para detectar duplicatas"}
5. Todas as tags e descrições devem estar em português.`;

async function classifyImageWithGemini(base64: string, mimeType: string, fileName: string): Promise<AiClassification> {
  const geminiKey = process.env.GEMINI_API_KEY;
  const lovableKey = process.env.LOVABLE_API_KEY;

  if (geminiKey) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(geminiKey)}`;
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              { text: `${SYSTEM_PROMPT}\nNome original do arquivo: ${fileName}` },
              { inline_data: { mime_type: mimeType, data: base64 } },
            ],
          },
        ],
        generationConfig: { responseMimeType: "application/json", temperature: 0.2 },
      }),
    });
    if (!res.ok) {
      throw new Error(`Gemini API falhou (${res.status}).`);
    }
    const json: any = await res.json();
    const rawText = json?.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
    return parseAiJson(rawText);
  }

  if (lovableKey) {
    const res = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${lovableKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          {
            role: "user",
            content: [
              { type: "text", text: `Arquivo: ${fileName}` },
              { type: "image_url", image_url: { url: `data:${mimeType};base64,${base64}` } },
            ],
          },
        ],
      }),
    });
    if (!res.ok) {
      throw new Error(`AI Gateway falhou (${res.status}).`);
    }
    const json: any = await res.json();
    const rawText = json?.choices?.[0]?.message?.content || "{}";
    return parseAiJson(rawText);
  }

  throw new Error("Configure GEMINI_API_KEY ou LOVABLE_API_KEY nas variáveis de ambiente para organizar com IA.");
}

function parseAiJson(raw: string): AiClassification {
  const cleaned = raw.replace(/```json|```/gi, "").trim();
  try {
    const parsed = JSON.parse(cleaned);
    const category = AI_CATEGORIES.includes(parsed.category) ? parsed.category : "Camisas";
    const isShirtPrint = parsed.isShirtPrint !== false;
    const characterName =
      typeof parsed.characterName === "string" && parsed.characterName.trim()
        ? parsed.characterName.trim().slice(0, 60)
        : "Estampa";
    const rawSubject = typeof parsed.subject === "string" ? parsed.subject.slice(0, 120) : characterName;
    const tags = Array.isArray(parsed.tags)
      ? parsed.tags.map((t: unknown) => String(t).trim().toLowerCase()).filter(Boolean).slice(0, 8)
      : [];
    if (characterName && !tags.includes(characterName.toLowerCase())) {
      tags.unshift(characterName.toLowerCase());
    }
    const visualSignature =
      typeof parsed.visualSignature === "string" ? parsed.visualSignature.slice(0, 120) : rawSubject;
    return { category, characterName, isShirtPrint, subject: rawSubject, tags, visualSignature };
  } catch {
    return {
      category: "Camisas",
      characterName: "Estampa",
      isShirtPrint: true,
      subject: "Estampa para camisa",
      tags: ["estampa", "camisa"],
      visualSignature: cleaned.slice(0, 80),
    };
  }
}

export async function organizeOwnerImagesWithAI(ownerKey: string, imageIds?: string[]) {
  if (!isGalleryAIConfigured()) {
    throw new Error("Chave GEMINI_API_KEY ou LOVABLE_API_KEY não configurada no servidor.");
  }

  // Conta quantas imagens já estão numeradas para continuar a numeração sequencial (#001, #002...)
  const { count: existingCategorizedCount } = await (supabaseAdmin as any)
    .from("gallery_images")
    .select("id", { count: "exact", head: true })
    .eq("owner_key", ownerKey)
    .not("ai_category", "is", null);

  let nextNumber = (existingCategorizedCount ?? 0) + 1;

  let query = (supabaseAdmin as any)
    .from("gallery_images")
    .select("*")
    .eq("owner_key", ownerKey)
    .order("original_name", { ascending: true })
    .limit(30);

  if (imageIds && imageIds.length > 0) {
    query = query.in("id", imageIds);
  } else {
    query = query.is("ai_category", null);
  }

  const { data: rows, error } = await query;
  if (error) throw new Error(`Erro ao carregar imagens para IA: ${error.message}`);

  const items: any[] = rows ?? [];
  let processed = 0;
  const errors: string[] = [];

  for (const img of items) {
    try {
      let fetched: { buffer: Buffer; contentType: string };
      if (img.source === "google_drive") {
        fetched = await fetchGoogleDriveFileBytes(ownerKey, img.source_file_id);
      } else {
        fetched = await fetchTelegramMediaBytes(ownerKey, img.source_container_id, img.source_message_id);
      }

      const base64 = fetched.buffer.toString("base64");
      const result = await classifyImageWithGemini(base64, fetched.contentType, img.original_name);
      const numTag = String(nextNumber).padStart(3, "0");
      nextNumber += 1;

      const organizedTitle = `#${numTag} - ${result.characterName} (${result.category})`;
      const dupHash = crypto
        .createHash("sha256")
        .update(`${result.category}|${result.visualSignature.toLowerCase()}|${img.width || 0}x${img.height || 0}`)
        .digest("hex")
        .slice(0, 16);

      await (supabaseAdmin as any)
        .from("gallery_images")
        .update({
          ai_category: result.isShirtPrint ? result.category : "Outros",
          ai_subject: organizedTitle,
          ai_tags: Array.from(new Set([`#${numTag}`, result.characterName.toLowerCase(), ...result.tags])).slice(0, 10),
          duplicate_hash: dupHash,
          updated_at: new Date().toISOString(),
        })
        .eq("id", img.id)
        .eq("owner_key", ownerKey);

      processed += 1;
    } catch (err: any) {
      errors.push(`${img.original_name}: ${err?.message || "erro"}`);
    }
  }

  return { processed, total: items.length, errors };
}

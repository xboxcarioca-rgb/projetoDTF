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
  subject: string;
  tags: string[];
  visualSignature: string;
}

const SYSTEM_PROMPT = `Você é um organizador visual profissional de bibliotecas de imagens para estamparia DTF, design e marketing.
Analise a imagem enviada e classifique em EXATAMENTE uma das categorias abaixo:
${AI_CATEGORIES.join(", ")}.

REGRAS OBRIGATÓRIAS:
1. NUNCA use reconhecimento facial e NUNCA tente identificar pessoas específicas pelo rosto ou nome. Se houver pessoas, descreva apenas o contexto genérico (ex: "modelo vestindo camiseta", "grupo em evento").
2. Responda APENAS com JSON válido no formato:
{"category":"...","subject":"descrição curta do assunto principal","tags":["tag1","tag2","tag3","tag4","tag5"],"visualSignature":"resumo visual objetivo para detectar duplicatas"}
3. Todas as tags e descrições devem estar em português.`;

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
    const category = AI_CATEGORIES.includes(parsed.category) ? parsed.category : "Outros";
    const subject = typeof parsed.subject === "string" ? parsed.subject.slice(0, 140) : "Imagem importada";
    const tags = Array.isArray(parsed.tags)
      ? parsed.tags.map((t: unknown) => String(t).trim().toLowerCase()).filter(Boolean).slice(0, 8)
      : [];
    const visualSignature =
      typeof parsed.visualSignature === "string" ? parsed.visualSignature.slice(0, 120) : subject;
    return { category, subject, tags, visualSignature };
  } catch {
    return {
      category: "Outros",
      subject: "Imagem importada",
      tags: ["imagem"],
      visualSignature: cleaned.slice(0, 80),
    };
  }
}

export async function organizeOwnerImagesWithAI(ownerKey: string, imageIds?: string[]) {
  if (!isGalleryAIConfigured()) {
    throw new Error("Chave GEMINI_API_KEY ou LOVABLE_API_KEY não configurada no servidor.");
  }

  let query = (supabaseAdmin as any)
    .from("gallery_images")
    .select("*")
    .eq("owner_key", ownerKey)
    .order("created_at", { ascending: false })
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
      const dupHash = crypto
        .createHash("sha256")
        .update(`${result.category}|${result.visualSignature.toLowerCase()}|${img.width || 0}x${img.height || 0}`)
        .digest("hex")
        .slice(0, 16);

      await (supabaseAdmin as any)
        .from("gallery_images")
        .update({
          ai_category: result.category,
          ai_subject: result.subject,
          ai_tags: result.tags,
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

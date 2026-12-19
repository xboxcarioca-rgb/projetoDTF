import crypto from "node:crypto";
import { supabaseAdmin } from "./client.server-BMj2q4-x.mjs";
import { fetchGoogleDriveFileBytes } from "./gallery-drive.server-BhExJIWu.mjs";
import { fetchTelegramMediaBytes } from "./gallery-telegram.server-DGS9x75i.mjs";
import { A as AI_CATEGORIES } from "./gallery.functions-BVgccQg_.mjs";
import "../_libs/telegram.mjs";
import "./index.mjs";
import "../_libs/seroval.mjs";
import "../_libs/react.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "tslib";
import "../_libs/supabase__functions-js.mjs";
import "./gallery-crypto.server-Bhal9Rlc.mjs";
import "./createServerRpc-wV0Vk4NU.mjs";
import "../_libs/zod.mjs";
import "node:async_hooks";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";
import "node:stream";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "../_libs/tanstack__react-router.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "async_hooks";
import "stream";
import "crypto";
import "../_libs/isbot.mjs";
import "../_libs/big-integer.mjs";
import "../_libs/ts-custom-error.mjs";
import "../_libs/pako.mjs";
import "../_libs/websocket.mjs";
import "url";
import "buffer";
import "events";
import "../_libs/debug.mjs";
import "tty";
import "fs";
import "net";
import "../_libs/ms.mjs";
import "../_libs/bufferutil.mjs";
import "../_libs/node-gyp-build.mjs";
import "path";
import "os";
import "../_libs/utf-8-validate.mjs";
import "http";
import "https";
import "../_libs/typedarray-to-buffer.mjs";
import "../_libs/is-typedarray.mjs";
import "../_libs/yaeti.mjs";
import "../_libs/async-mutex.mjs";
import "../_libs/tslib.mjs";
import "../_libs/socks.mjs";
import "../_libs/smart-buffer.mjs";
import "../_libs/ip-address.mjs";
import "../_libs/cryptography__aes.mjs";
import "../_libs/mime.mjs";
import "../_libs/htmlparser2.mjs";
import "../_libs/entities.mjs";
import "../_libs/domhandler.mjs";
import "../_libs/domelementtype.mjs";
import "../_libs/domutils.mjs";
import "../_libs/dom-serializer.mjs";
import "../_libs/store2.mjs";
import "../_libs/node-localstorage.mjs";
import "../_libs/write-file-atomic.mjs";
import "../_libs/graceful-fs.mjs";
import "constants";
import "assert";
import "../_libs/slide.mjs";
import "../_libs/imurmurhash.mjs";
function isGalleryAIConfigured() {
  return Boolean(process.env.GEMINI_API_KEY || process.env.LOVABLE_API_KEY);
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
async function classifyImageWithGemini(base64, mimeType, fileName) {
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
              { text: `${SYSTEM_PROMPT}
Nome original do arquivo: ${fileName}` },
              { inline_data: { mime_type: mimeType, data: base64 } }
            ]
          }
        ],
        generationConfig: { responseMimeType: "application/json", temperature: 0.2 }
      })
    });
    if (!res.ok) {
      throw new Error(`Gemini API falhou (${res.status}).`);
    }
    const json = await res.json();
    const rawText = json?.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
    return parseAiJson(rawText);
  }
  if (lovableKey) {
    const res = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${lovableKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          {
            role: "user",
            content: [
              { type: "text", text: `Arquivo: ${fileName}` },
              { type: "image_url", image_url: { url: `data:${mimeType};base64,${base64}` } }
            ]
          }
        ]
      })
    });
    if (!res.ok) {
      throw new Error(`AI Gateway falhou (${res.status}).`);
    }
    const json = await res.json();
    const rawText = json?.choices?.[0]?.message?.content || "{}";
    return parseAiJson(rawText);
  }
  throw new Error("Configure GEMINI_API_KEY ou LOVABLE_API_KEY nas variáveis de ambiente para organizar com IA.");
}
function parseAiJson(raw) {
  const cleaned = raw.replace(/```json|```/gi, "").trim();
  try {
    const parsed = JSON.parse(cleaned);
    const category = AI_CATEGORIES.includes(parsed.category) ? parsed.category : "Camisas";
    const isShirtPrint = parsed.isShirtPrint !== false;
    const characterName = typeof parsed.characterName === "string" && parsed.characterName.trim() ? parsed.characterName.trim().slice(0, 60) : "Estampa";
    const rawSubject = typeof parsed.subject === "string" ? parsed.subject.slice(0, 120) : characterName;
    const tags = Array.isArray(parsed.tags) ? parsed.tags.map((t) => String(t).trim().toLowerCase()).filter(Boolean).slice(0, 8) : [];
    if (characterName && !tags.includes(characterName.toLowerCase())) {
      tags.unshift(characterName.toLowerCase());
    }
    const visualSignature = typeof parsed.visualSignature === "string" ? parsed.visualSignature.slice(0, 120) : rawSubject;
    return { category, characterName, isShirtPrint, subject: rawSubject, tags, visualSignature };
  } catch {
    return {
      category: "Camisas",
      characterName: "Estampa",
      isShirtPrint: true,
      subject: "Estampa para camisa",
      tags: ["estampa", "camisa"],
      visualSignature: cleaned.slice(0, 80)
    };
  }
}
async function organizeOwnerImagesWithAI(ownerKey, imageIds) {
  if (!isGalleryAIConfigured()) {
    throw new Error("Chave GEMINI_API_KEY ou LOVABLE_API_KEY não configurada no servidor.");
  }
  const { count: existingCategorizedCount } = await supabaseAdmin.from("gallery_images").select("id", { count: "exact", head: true }).eq("owner_key", ownerKey).not("ai_category", "is", null);
  let nextNumber = (existingCategorizedCount ?? 0) + 1;
  let query = supabaseAdmin.from("gallery_images").select("*").eq("owner_key", ownerKey).order("original_name", { ascending: true }).limit(30);
  if (imageIds && imageIds.length > 0) {
    query = query.in("id", imageIds);
  } else {
    query = query.is("ai_category", null);
  }
  const { data: rows, error } = await query;
  if (error) throw new Error(`Erro ao carregar imagens para IA: ${error.message}`);
  const items = rows ?? [];
  let processed = 0;
  const errors = [];
  for (const img of items) {
    try {
      let fetched;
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
      const dupHash = crypto.createHash("sha256").update(`${result.category}|${result.visualSignature.toLowerCase()}|${img.width || 0}x${img.height || 0}`).digest("hex").slice(0, 16);
      await supabaseAdmin.from("gallery_images").update({
        ai_category: result.isShirtPrint ? result.category : "Outros",
        ai_subject: organizedTitle,
        ai_tags: Array.from(/* @__PURE__ */ new Set([`#${numTag}`, result.characterName.toLowerCase(), ...result.tags])).slice(0, 10),
        duplicate_hash: dupHash,
        updated_at: (/* @__PURE__ */ new Date()).toISOString()
      }).eq("id", img.id).eq("owner_key", ownerKey);
      processed += 1;
    } catch (err) {
      errors.push(`${img.original_name}: ${err?.message || "erro"}`);
    }
  }
  return { processed, total: items.length, errors };
}
export {
  isGalleryAIConfigured,
  organizeOwnerImagesWithAI
};

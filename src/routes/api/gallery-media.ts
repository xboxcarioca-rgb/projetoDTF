import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/gallery-media")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async ({ request }) => {
        try {
          const { getGalleryOwnerKey } = await import("@/lib/gallery-crypto.server");
          const ownerKey = await getGalleryOwnerKey();
          const url = new URL(request.url);
          const id = url.searchParams.get("id");
          const download = url.searchParams.get("download") === "1";

          if (!id) return new Response("ID não informado.", { status: 400 });

          const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
          const { data: item, error } = await (supabaseAdmin as any)
            .from("gallery_images")
            .select("*")
            .eq("id", id)
            .eq("owner_key", ownerKey)
            .maybeSingle();

          if (error || !item) {
            return new Response("Imagem não encontrada.", { status: 404 });
          }

          let fetched: { buffer: Buffer; contentType: string };
          if (item.source === "google_drive") {
            const { fetchGoogleDriveFileBytes } = await import("@/lib/gallery-drive.server");
            fetched = await fetchGoogleDriveFileBytes(ownerKey, item.source_file_id);
          } else {
            const { fetchTelegramMediaBytes } = await import("@/lib/gallery-telegram.server");
            fetched = await fetchTelegramMediaBytes(
              ownerKey,
              item.source_container_id,
              item.source_message_id,
            );
          }

          const headers: Record<string, string> = {
            "Content-Type": fetched.contentType,
            "Cache-Control": "private, max-age=3600",
            "X-Content-Type-Options": "nosniff",
          };
          if (download) {
            const safeName = String(item.original_name || "imagem").replace(/[\\/\r\n";]/g, "_");
            headers["Content-Disposition"] = `attachment; filename="${safeName}"`;
          }

          return new Response(new Uint8Array(fetched.buffer), { status: 200, headers });
        } catch (err: any) {
          return new Response(err?.message || "Erro ao carregar mídia.", { status: 403 });
        }
      },
    },
  },
});

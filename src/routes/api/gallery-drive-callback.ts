import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/gallery-drive-callback")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async ({ request }) => {
        const url = new URL(request.url);
        const code = url.searchParams.get("code");
        const state = url.searchParams.get("state");
        const oauthError = url.searchParams.get("error");

        if (oauthError) {
          return Response.redirect(`${url.origin}/galeria-3d?driveError=${encodeURIComponent(oauthError)}`, 302);
        }
        if (!code || !state) {
          return Response.redirect(`${url.origin}/galeria-3d?driveError=missing_code`, 302);
        }

        try {
          const { verifyOAuthState } = await import("@/lib/gallery-crypto.server");
          const { exchangeGoogleDriveCode } = await import("@/lib/gallery-drive.server");
          const parsedState = verifyOAuthState(state);
          await exchangeGoogleDriveCode(code, url.origin, parsedState.ownerKey);
          const target = parsedState.returnTo?.startsWith("/") ? parsedState.returnTo : "/galeria-3d";
          return Response.redirect(`${url.origin}${target}?drive=connected`, 302);
        } catch (err: any) {
          return Response.redirect(
            `${url.origin}/galeria-3d?driveError=${encodeURIComponent(err?.message || "oauth_failed")}`,
            302,
          );
        }
      },
    },
  },
});

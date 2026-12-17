import { defineConfig } from "@lovable.dev/vite-tanstack-config";

const cloudflareWorkersStub = () => ({
  name: "cloudflare-workers-stub",
  resolveId(id: string) {
    if (id === "cloudflare:workers") return "\0cloudflare:workers";
  },
  load(id: string) {
    if (id === "\0cloudflare:workers") {
      return "export class WorkerEntrypoint {}\nexport const env = {};\n";
    }
  },
});

export default defineConfig({
  vite: {
    plugins: [cloudflareWorkersStub()],
  },
});

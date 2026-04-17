import { defineConfig } from "@lovable.dev/vite-tanstack-config";
// @ts-ignore - we need to import the adapter to override the default
import { vercelAdapter } from "@tanstack/start-adapter-vercel";

export default defineConfig({
  // @ts-ignore
  start: {
    adapter: vercelAdapter(),
  },
});

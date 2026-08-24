import { defineConfig } from "vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { nitro } from "nitro/vite";

// Plain Vite + React + TanStack Start config (no Lovable wrapper).
// Deploy target: Vercel (nitro `vercel` preset emits .vercel/output).
export default defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [
    tailwindcss(),
    tanstackStart({
      // TanStack Start's server entry is redirected to src/server.ts (SSR error wrapper).
      server: { entry: "server" },
    }),
    nitro({ preset: process.env["NITRO_PRESET"] ?? "vercel" }),
    viteReact(),
  ],
  server: {
    host: "::",
    port: 8080,
    strictPort: true,
    allowedHosts: true,
  },
  preview: {
    host: "::",
    port: 8080,
  },
});

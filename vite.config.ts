import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from '@tailwindcss/vite'
import path from "path";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      src: path.resolve("src"),
      pages: path.resolve("src/pages"),
      utils: path.resolve("src/utils"),
      ui: path.resolve("src/ui"),
      modules: path.resolve("src/modules"),
      assets: path.resolve("src/assets"),
      hooks: path.resolve("src/hooks"),
    },
  },
  preview: {
    host: true,
    allowedHosts: true,
  },
});


import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

export default defineConfig({
  base: "/campaign/",

  plugins: [
    react(),
    tailwindcss(),
  ],

  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src")
    },
  },

  server: {
    watch: {
      usePolling: true,
      interval: 500,
    },
  },

  build: {
    outDir: "../dist/campaign",
    emptyOutDir: false,
  },
});

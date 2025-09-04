// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "path";

export default defineConfig({
  root: "client",                            // <- client is the app root
  plugins: [react()],
  resolve: {
    alias: {
      "@": resolve(__dirname, "client/src"),
      "@shared": resolve(__dirname, "shared"),
    },
  },
  build: {
    outDir: "dist",                           // client/dist
    emptyOutDir: true,
  },
  server: {
    proxy: { "/api": "http://localhost:5000" } // optional for local dev
  }
});

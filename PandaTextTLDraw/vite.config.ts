import path from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ["@pandatext/core", "@pandatext/textview", "@pandatext/tldraw"],
  },
  server: {
    fs: {
      allow: [path.resolve(import.meta.dirname, "..")],
    },
  },
});

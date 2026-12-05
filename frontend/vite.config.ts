/// <reference types="vitest/config" />
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "vite";

// This project lives outside the integration on purpose: only its output ships,
// as a single ES module the integration serves from its own `www/`.
// The manifest's version, set in the panel: the ⋮ menu shows it, and asks for a
// reload when Home Assistant loaded a newer integration.
const manifest = JSON.parse(
  readFileSync(resolve(__dirname, "../custom_components/picnic_ha/manifest.json"), "utf8"),
);

export default defineConfig({
  define: { __VERSION__: JSON.stringify(manifest.version) },
  build: {
    outDir: resolve(__dirname, "../custom_components/picnic_ha/www"),
    emptyOutDir: false,
    target: "esnext",
    lib: {
      entry: resolve(__dirname, "src/main.ts"),
      formats: ["es"],
      fileName: () => "index.js",
    },
    rollupOptions: {
      // Home Assistant loads one module URL: keep everything in one file.
      output: { inlineDynamicImports: true },
    },
  },
  test: { include: ["tests/*.test.ts"] },
});

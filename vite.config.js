import { readFileSync } from "node:fs";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  appType: "mpa",
  base: "./",
  input: [
    "index.html",
    "docs/index.html",
    "examples/component.html",
    "examples/vanilla.html",
  ],
  plugins: [
    tailwindcss(),
    {
      name: "dither-box-license",
      generateBundle() {
        this.emitFile({
          type: "asset",
          fileName: "LICENSE",
          source: readFileSync(new URL("./LICENSE", import.meta.url)),
        });
      },
    },
  ],
});

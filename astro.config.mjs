import { defineConfig } from "astro/config";

export default defineConfig({ site: "https://decoz.id", output: "static",
  build: { format: "file" },
});

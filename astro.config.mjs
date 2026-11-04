import { defineConfig } from "astro/config";

export default defineConfig({
  server: { port: 8080 },
  devToolbar: { enabled: false },
  // Keep line breaks as spaces, so prose can be written across several lines.
  compressHTML: false,
});

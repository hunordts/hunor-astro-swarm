import { defineConfig } from "astro/config";

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: "https://example.com",
  output: "static",
  devToolbar: {
    // Astro dev toolbar is useful during local development.
    // It is only shown in `astro dev` (never in production builds).
    enabled: true
  }
});

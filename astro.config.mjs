import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://lunaaastudio.com",
  trailingSlash: "ignore",

  integrations: [
    sitemap({
      // /game-fair is a permanent redirect stub — keep it out of the index.
      filter: (page) => !page.includes("/game-fair"),
    }),
  ],

  image: {
    service: { entrypoint: "astro/assets/services/sharp" },
  },

  // Fonts are preloaded in the layout head, so keep the critical CSS inlined
  // and let the rest ship as a hashed, long-cache asset.
  build: { inlineStylesheets: "auto" },

  // Prefetch links the visitor is likely to open next.
  prefetch: { prefetchAll: true, defaultStrategy: "viewport" },

  compressHTML: true,
});

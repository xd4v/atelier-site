// @ts-check
import { defineConfig, fontProviders } from "astro/config";

// Static output, no adapter: one page needs no server.
export default defineConfig({
  fonts: [
    {
      // The app's family (atelier repo, crates/app/src/theme.rs `FAMILY`), subset by
      // scripts/subset-fonts.sh. Astro writes the @font-face rules, the preloads and a
      // metric-matched fallback, so the swap does not shift the layout.
      provider: fontProviders.local(),
      name: "JetBrains Mono",
      cssVariable: "--font-mono",
      fallbacks: ["monospace"],
      options: {
        variants: [
          {
            src: ["./src/assets/fonts/JetBrainsMono-Regular.woff2"],
            weight: 400,
            style: "normal",
          },
          {
            src: ["./src/assets/fonts/JetBrainsMono-SemiBold.woff2"],
            weight: 600,
            style: "normal",
          },
        ],
      },
    },
  ],
});

// @ts-check
import { defineConfig, envField, fontProviders } from "astro/config";
import { feedback } from "./scripts/feedback.mjs";

// Static output, no adapter: one page needs no server.
export default defineConfig({
  // The comment tool's store, under `pnpm dev` only (scripts/feedback.mjs).
  vite: { plugins: [feedback()] },
  env: {
    schema: {
      // Set by Vercel at build time; unset on this Mac and in CI. Only production loads analytics.
      VERCEL_ENV: envField.enum({
        context: "server",
        access: "public",
        values: ["production", "preview", "development"],
        optional: true,
      }),
    },
  },
  // No Markdown on the page; Shiki's inline styles would not pass the policy below anyway.
  markdown: { syntaxHighlight: false },
  security: {
    // The Content-Security-Policy, as a <meta> Astro writes into each page: it hashes the inline
    // <style>s (the font's @font-face rules, the page's CSS) and scripts, so neither directive
    // needs 'unsafe-inline'. 'self' is for the analytics script (/_vercel/insights/script.js).
    // frame-ancestors has no effect in a <meta>, so it is a header (vercel.json), with the
    // other headers.
    csp: {
      directives: [
        "default-src 'self'",
        "base-uri 'none'",
        "form-action 'self'",
        "object-src 'none'",
      ],
      scriptDirective: { resources: ["'self'"] },
      styleDirective: { resources: ["'self'"] },
    },
  },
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
    {
      // The brand's face for the site's words (atelier repo, brand/design-system/05-type.md):
      // Archivo from google/fonts, variable, its width fixed and its weights 400 to 700 kept, subset
      // by scripts/subset-fonts.sh.
      provider: fontProviders.local(),
      name: "Archivo",
      cssVariable: "--font-sans",
      fallbacks: ["Helvetica Neue", "Arial", "sans-serif"],
      options: {
        variants: [
          {
            src: ["./src/assets/fonts/Archivo.woff2"],
            weight: "400 700",
            style: "normal",
          },
        ],
      },
    },
  ],
});

// @ts-check
import { defineConfig, envField, fontProviders } from "astro/config";
import { feedback } from "./scripts/feedback.mjs";

// Static output, no adapter: the landing page and the docs are files; nothing needs a server.
export default defineConfig({
  // The site's address, in this one place: canonical URLs, the sitemap, llms.txt and the Open Graph
  // cards read it. It moves to https://oyez.sh once the domain is bought (L0 call 1, L9).
  site: "https://oyez.baussart.me",
  // One URL a page: /docs/agents/mcp, never /docs/agents/mcp/ beside it. Each page is a file
  // (docs/agents/mcp.html) that Vercel serves without its extension (vercel.json, cleanUrls).
  trailingSlash: "never",
  build: { format: "file" },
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
  markdown: {
    // The docs' code, highlighted as they are built, with no script in the page: Prism, which
    // marks tokens with classes the docs' CSS colours. Shiki writes each colour into an inline
    // style attribute, which the policy below refuses (no 'unsafe-inline').
    syntaxHighlight: "prism",
  },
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
      // The face that types: the app's family (oyez repo, crates/app/src/theme.rs `FAMILY`),
      // and every word on the page that is not a headline. Subset by scripts/subset-fonts.sh. Astro
      // writes the @font-face rules, the preloads and a metric-matched fallback, so the swap does
      // not shift the layout.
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
      // The face that shouts: Oyez Display, the brand's own (oyez repo, brand/oyez/font: Archivo
      // made monoline with the wordmark's O Y E Z and round dots, under the OFL), for every
      // headline, column title and number, in capitals, and for a statement in sentence case: copied
      // as built there, OyezDisplay.woff2, its OFL beside it. Its fallback is the nearest black a
      // Mac has.
      provider: fontProviders.local(),
      name: "Oyez Display",
      cssVariable: "--font-oyez",
      fallbacks: ["Arial Black", "sans-serif"],
      options: {
        variants: [
          {
            src: ["./src/assets/fonts/OyezDisplay.woff2"],
            weight: 900,
            style: "normal",
          },
        ],
      },
    },
  ],
});

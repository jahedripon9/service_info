import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const canonicalPlaceholder = "__CANONICAL_HREF__";

export default defineConfig({
  plugins: [
    react(),
    {
      name: "keep-canonical-verbatim",
      transformIndexHtml: {
        order: "pre",
        handler(html) {
          return html.replace(
            '<link rel="canonical" href="./index.html" />',
            `<link rel="canonical" href="${canonicalPlaceholder}" />`,
          );
        },
      },
    },
    {
      name: "restore-canonical",
      transformIndexHtml: {
        order: "post",
        handler(html) {
          return html.replace(
            `<link rel="canonical" href="${canonicalPlaceholder}" />`,
            '<link rel="canonical" href="./index.html" />',
          );
        },
      },
    },
  ],
});

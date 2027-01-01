import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  base: "/Portfolio/",
  plugins: [
    tailwindcss(),
    tanstackStart({
      // Every page is written as real HTML, so search engines and link previews can read it.
      prerender: {
        enabled: true,
        crawlLinks: true,
        failOnError: true,
        // Skip links to files such as the résumé PDF. Writing them as a page damages them.
        filter: ({ path }) => !/\.[a-z0-9]+$/i.test(path),
      },
      // The empty shell is only the fallback for unknown addresses.
      spa: { enabled: true, prerender: { outputPath: "/404.html", crawlLinks: false } },
    }),
    viteReact(),
  ],
  resolve: {
    alias: {
      "@": `${process.cwd()}/src`,
    },
    tsconfigPaths: true,
    dedupe: ["react", "react-dom", "@tanstack/react-query", "@tanstack/query-core"],
  },
});

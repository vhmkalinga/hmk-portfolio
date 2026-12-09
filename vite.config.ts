import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  // BASE_PATH lets the same build work at a domain root ("/") or under a
  // sub-path such as GitHub Pages project sites ("/hmk-portfolio/").
  const rawBase = env.BASE_PATH || "/";
  const base = rawBase.endsWith("/") ? rawBase : `${rawBase}/`;

  // Public site URL (no trailing slash), used for canonical/OG tags.
  const siteUrl = (env.VITE_SITE_URL || "").replace(/\/$/, "");

  return {
    base,
    plugins: [
      react(),
      tailwindcss(),
      {
        name: "site-url-meta",
        transformIndexHtml(html) {
          // Without a known public URL, drop tags that need an absolute URL
          // (canonical, og:url, og:image) rather than emitting broken ones.
          if (!siteUrl) {
            return html
              .split("\n")
              .filter((line) => !line.includes("%SITE_URL%"))
              .join("\n");
          }
          return html.replace(/%SITE_URL%/g, siteUrl);
        },
        generateBundle() {
          const robots = ["User-agent: *", "Allow: /"];
          if (siteUrl) robots.push(`Sitemap: ${siteUrl}/sitemap.xml`);
          this.emitFile({ type: "asset", fileName: "robots.txt", source: `${robots.join("\n")}\n` });

          if (siteUrl) {
            const today = new Date().toISOString().slice(0, 10);
            this.emitFile({
              type: "asset",
              fileName: "sitemap.xml",
              source:
                `<?xml version="1.0" encoding="UTF-8"?>\n` +
                `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
                `  <url><loc>${siteUrl}/</loc><lastmod>${today}</lastmod></url>\n` +
                `</urlset>\n`,
            });
          }
        },
      },
    ],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
    build: {
      target: "es2020",
      sourcemap: false,
      cssCodeSplit: true,
    },
    server: {
      port: Number(env.PORT) || 5173,
    },
  };
});

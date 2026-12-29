import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { getSiteUrl } from "./scripts/site-url.mjs";

/** Writes canonical URLs, robots.txt and sitemap.xml from SITE_URL. */
const seo = (url: string): Plugin => ({
  name: "seo",
  transformIndexHtml: (html) => html.replaceAll("%SITE_URL%", url),
  generateBundle() {
    this.emitFile({ type: "asset", fileName: "robots.txt", source: `User-agent: *\nAllow: /\nSitemap: ${url}/sitemap.xml\n` });
    this.emitFile({ type: "asset", fileName: "sitemap.xml", source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${url}/</loc></url></urlset>\n` });
  },
});

export default defineConfig(({ mode, isSsrBuild }) => ({
  plugins: [react(), tailwindcss(), !isSsrBuild && seo(getSiteUrl(mode))],
}));

import { readFile, rm, writeFile } from "node:fs/promises";
import { getSiteUrl, PLACEHOLDER_URL } from "./site-url.mjs";

const url = getSiteUrl();
const { render, schema } = await import("../dist-ssr/entry-server.js");
const json = JSON.stringify(schema(url)).replaceAll("<", "\\u003c");
const template = await readFile("dist/index.html", "utf8");
const html = template
  .replace("<!--app-->", () => render())
  .replace("<!--schema-->", () => `<script type="application/ld+json">${json}</script>`);
await writeFile("dist/index.html", html);
await rm("dist-ssr", { recursive: true, force: true });
console.log(`Prerendered dist/index.html for ${url}`);
if (url === PLACEHOLDER_URL) console.warn("WARNING: SITE_URL is not set. SEO URLs use the placeholder domain.");

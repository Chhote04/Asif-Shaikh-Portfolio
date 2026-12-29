import { loadEnv } from "vite";

export const PLACEHOLDER_URL = "https://example.com";

/** Single source of the public domain: SITE_URL from the host or a .env file. */
export function getSiteUrl(mode = "production") {
  const env = loadEnv(mode, process.cwd(), "");
  return (env.SITE_URL || PLACEHOLDER_URL).trim().replace(/\/+$/, "");
}

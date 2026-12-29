import { site } from "./config";

export const waReady = /^\d{10,15}$/.test(site.whatsappNumber);
export const waUrl = (text: string) => `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`;
export const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
export const goTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth" });
  history.replaceState(null, "", `#${id}`);
};
/** Accepts 10-digit Indian mobiles, optionally prefixed with +91 or 0. */
export const validMobile = (v: string) => /^(?:\+?91|0)?[6-9]\d{9}$/.test(v.replace(/[\s-]/g, ""));

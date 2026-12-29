import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App";
import { expertise, site } from "./config";

export const render = () => renderToString(<StrictMode><App /></StrictMode>);

/** Person schema built only from facts in config.ts. */
export const schema = (url: string) => ({
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${url}/#person`,
  name: site.artistName,
  jobTitle: site.profession,
  url: `${url}/`,
  image: `${url}${site.heroImage}`,
  address: { "@type": "PostalAddress", addressLocality: "Gwalior", addressRegion: "Madhya Pradesh", addressCountry: "IN" },
  worksFor: { "@type": "Organization", name: "Lakmé Beauty" },
  knowsAbout: expertise.map((e) => e.title),
  ...(site.instagramUrl && { sameAs: [site.instagramUrl] }),
});

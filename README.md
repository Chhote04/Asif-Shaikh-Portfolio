# Asif Shaikh: Hair Artist Portfolio

React, Vite, TypeScript, Tailwind CSS 4, React Three Fiber, GSAP ScrollTrigger, Framer Motion, Lucide.

## Setup and local development
Needs Node.js 22.12 or newer.

    npm install
    npm run dev        # http://localhost:5173

## Production build
    cp .env.example .env    # set SITE_URL to the real domain
    npm run build           # client build + prerender, output in dist/
    npm run preview

`SITE_URL` fills the canonical URL, Open Graph and Twitter tags, structured data, robots.txt and sitemap.xml. `scripts/prerender.mjs` writes the page content into `dist/index.html`.

## Deploy on Vercel
1. Push this folder to a GitHub repository.
2. In Vercel choose Add New > Project and import it. The preset is Vite (build `npm run build`, output `dist`).
3. Add the environment variable `SITE_URL` = `https://your-domain`.
4. Deploy. Add a custom domain under Settings > Domains, then redeploy.

## Before going live (`src/config.ts`)
- `WHATSAPP_NUMBER`: digits only with country code, e.g. 91XXXXXXXXXX. Until set, the form only prepares a message to copy.
- `instagramUrl`, `email`, `googleMapsUrl`: empty values show "coming soon".
- Testimonials: use real reviews with permission and set `demo: false`.
- Confirm the 2019 and 2024 timeline dates, and that Lakmé Beauty is happy to be named.

## Replace demo images with real work
1. Put photos in `public/work/` (WebP, about 1200px wide, under 200 KB each, descriptive names such as `bridal-hairstyle-gwalior-01.webp`; add `width` and `height` in the config). Get each client's consent.
2. In `portfolio` in `src/config.ts`, list each photo with its own `src`, `category`, `title`, `alt` and `demo: false`.
   Replace the generated `.map(...)` list with plain objects, for example:

       { src: "/work/bride-01.webp", category: "Bridal", title: "Bridal bun", alt: "Low bridal bun with flowers", demo: false },

3. Change the `image` paths in `expertise`, and the `alt` text in `src/components/Sections.tsx`.
4. Remove the "Demo placeholders only" line in `src/components/Gallery.tsx`.

Portraits are `public/images/asif-hero.webp` and `asif-about.webp` (transparent background).

## Structure
    src/config.ts        all editable content
    src/lib.ts           WhatsApp, validation, scrolling
    src/components/      Nav, Hero, Sections, Gallery, Testimonials, Contact
    src/three/           3D hair sculpture (lazy loaded, lighter on phones)
    public/              portraits, demo art, favicon, social image

## After deployment
1. Add the site to Google Search Console and submit `/sitemap.xml`.
2. Put the link in the Instagram bio.
3. Consider a Google Business Profile if Asif takes clients independently.
4. If the hero image filename changes, update the preload link in `index.html`.

# Kendre's Eye & Dental Clinic – Website

Next.js (App Router) + TypeScript + Tailwind CSS v4 + Framer Motion.
Designed & developed by [CodeWinx IT Solutions](https://codewinxitsolution.com).

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```

Requires Node.js 20.9+ (tested on Node 22). The build downloads Google Fonts, so it needs internet access.

## Before going live

1. **Domain** – set `NEXT_PUBLIC_SITE_URL` (e.g. in `.env.production`) to the real domain. It is used for canonical URLs, sitemap, robots and JSON-LD. Default placeholder: `https://www.kendreclinic.in`.
2. **NMC / DCI details** – add each doctor's verified qualifications and State Medical/Dental Council registration number in `src/lib/site.ts` (`qualifications`, `registration`). They show on the doctor cards automatically when filled.
3. **Timings** – clinic hours were not available publicly. The site says "Please call to confirm timings". Add them in `src/lib/site.ts` / `src/content/common.ts` if you want them shown.
4. **Address** – verify the address and pincode (Ganj Golai, Latur 413512) and the Google Maps query in `src/lib/site.ts`.

## Structure

```
src/
  app/                 routes (/, /eye-care, /dental-care, /doctors, /facilities,
                       /patient-guide, /contact, /disclaimer, /privacy-policy)
                       + sitemap.ts, robots.ts, manifest.ts, icon.png, apple-icon.png
  components/
    layout/            Navbar, Footer, FloatingActions (WhatsApp / Call / Map), LanguageToggle
    home/              Hero (orbit), split slider, service grid, journey, facilities, doctors
    eye/ dental/       page-specific interactive sections
    ui/                AnimatedLogo, ServiceExplorer, Illustrations, primitives, JsonLd
  content/             all bilingual (English / Marathi) text – edit content here
  lib/                 site config (phones, address), i18n, SEO helpers
```

## Content compliance

The copy avoids testimonials, before/after images, superlatives ("best", "No. 1"), guarantees,
prices and offers, and every page links to a medical disclaimer, in line with NMC (2023) and DCI
guidance on professional conduct.

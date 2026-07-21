# Pro Club NCR — Luxury Real Estate Website

A premium, production-grade real estate website for **Pro Club NCR** (Greater Noida, Uttar Pradesh), built with Next.js 16, React 19, TypeScript and Tailwind v4, with Framer Motion, GSAP and Lenis for cinematic motion.

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
```

Build & run for production:

```bash
npm run build
npm start
```

## What's inside

- **16+ pages** — Home, Properties, Independent Houses, Commercial, Agricultural / Industrial land, Farmhouses, Investment, Areas directory (index + per-locality), Property detail, Advanced Search, About, Contact, Blog (index + posts), FAQ, Careers, Privacy, Terms, EMI Calculator, custom 404.
- **Greater Noida directory** — 27 localities with overview, property types, schools, hospitals, metro, market, investment potential, lifestyle, landmarks, map and CTA.
- **Property system** — rich cards (price, type, area, beds/baths, facing, status, possession) with Schedule Visit, WhatsApp, Call, Share and Favourite; advanced client-side search with filters; wishlist; comparison-ready data model.
- **Admin CMS** — password-protected `/admin` to add / edit / delete Properties, Localities, Testimonials, Blog and Team, with image upload. No coding required; changes save to `/data/*.json` and appear on the site immediately.
- **SEO** — per-page metadata, OpenGraph, JSON-LD (RealEstateAgent, Product, FAQ, BlogPosting), `sitemap.xml`, `robots.txt`.
- **Premium UX** — smooth scroll, custom cursor, loading screen, floating nav with mega-menu, dark/light mode, animated counters, testimonials slider, glassmorphism, micro-interactions, full responsiveness.

## Editing content

All content lives in `/data/*.json` and is edited through the admin console at **`/admin`**.

- Default password: `proclub2026`
- **Change it** by setting the `ADMIN_PASSWORD` environment variable.

You can also edit the JSON files directly. Central brand/contact details (phone, WhatsApp, email, address, socials, RERA) live in **`lib/site.ts`**.

## Deployment

### Netlify (with live admin CMS) — recommended
Content is stored in **Netlify Blobs** in production, so admin edits made on the live site persist across redeploys, and appear immediately (content pages render dynamically).

1. Push this project to a **GitHub** repo.
2. Netlify → **Add new site → Import from Git** → select the repo. Netlify auto-detects Next.js and installs the Next runtime + Blobs.
3. Add environment variables: **`ADMIN_PASSWORD`** (your admin secret) and **`NODE_VERSION`** = `20`.
4. **Deploy.** Visit `your-site.netlify.app/admin` and sign in — edits save to Netlify Blobs and are live instantly.

No database or extra account is needed — Blobs is built into Netlify. Uploaded images are stored in Blobs and served via `/api/media/…`.

### Other hosts
- **Vercel / any Node host:** `npm run build && npm start`. In dev/non-Netlify environments the CMS falls back to the local `data/*.json` files and `public/uploads`.

## Project structure

```
app/            Routes (pages, API routes, admin)
components/     UI, layout, home sections, property, locality, blog, admin
content/        Typed accessors that read from /data
data/           Editable JSON content (managed by the admin CMS)
lib/            site config, types, helpers, admin store + schemas
public/         Static assets + /uploads (admin image uploads)
```

## Tech

Next.js 16 · React 19 · TypeScript · Tailwind CSS v4 · Framer Motion · GSAP · Lenis · React Hook Form + Zod · Embla · Lucide.

---
© Pro Club NCR. Built as a complete, production-ready website.

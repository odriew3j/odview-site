# ODView site (odview.ir)

Public website for **ODView — Original Digital View**: landing page, Meet-P
product page, works/portfolio, blog, about/team, privacy and terms.
Persian (RTL, default) + English (LTR) with a language toggle, and
light/dark mode. Built as a **fully static export** so it can be hosted
free on Cloudflare Pages (and moved to any static host later).

## Stack

- Next.js (App Router, `output: "export"`) + React + TypeScript
- Tailwind CSS v4
- Vazirmatn font via CDN (supports Persian)

## Local development

```bash
npm install
npm run dev     # http://localhost:3000
```

## Build

```bash
npm run build   # static site is written to out/
```

## Deploy — Cloudflare Pages

| Setting          | Value           |
| ---------------- | --------------- |
| Framework preset | Next.js (Static HTML Export) or None |
| Build command    | `npm run build` |
| Build output dir | `out`           |
| Node version     | 22 or newer     |

Connect the GitHub repo in Cloudflare Pages, then add the custom domains
`odview.ir` and `www.odview.ir` in the Pages project settings. The
`meet.odview.ir` subdomain is separate (Meet-P server) and is not touched
by this site.

Support email (`support@odview.ir`) is handled by Cloudflare Email
Routing, not by this repo.

## Editing content

- **UI strings / translations:** `lib/i18n.tsx` (every string has `fa` + `en`).
- **Works / portfolio:** `lib/content.ts` → `works` array. Append an item;
  set `featured: true` to also show it on the home page.
- **Blog posts:** `lib/content.ts` → `posts` array. Append an item with a
  unique `slug`, ISO `date`, and `body.fa` / `body.en` paragraph arrays.
  The list page, post page and static params are generated automatically.
  (Also add the new URL to `public/sitemap.xml`.)
- **Privacy / terms:** `app/privacy/page.tsx`, `app/terms/page.tsx`.
- **Logo / icon:** `public/logo.jpg` (wordmark), `public/icon.jpg` (favicon).

Language and theme choices persist in `localStorage`
(`odview-lang`, `odview-theme`) and are applied before first paint by an
inline script in `app/layout.tsx`, so there is no flash of wrong
theme/direction.

## Notes

- No API routes, no server runtime — everything is static HTML/CSS/JS.
- Store download buttons (Cafe Bazaar / Myket) on `/meet-p` are marked
  "coming soon" until the Android app is published; replace them with
  real links in `app/meet-p/page.tsx` when ready.

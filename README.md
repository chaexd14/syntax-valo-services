# Synntax Valorant Services

A static, mobile-first Next.js storefront and quotation builder for Synntax's direct Valorant services. Visitors configure an estimate, export or copy a self-contained quotation, then confirm availability and terms through a configured social channel.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Verify and export

```bash
npm run typecheck
npm run lint
npm run build
```

`npm run build` creates the deployable static site in `out/`. No Node.js server, database, API route, authentication system, or payment gateway is required.

## Configure the site

Business-specific information lives in `src/config/`:

- `profile.ts` — alias, verified credentials, agents, roles, and optional statistics.
- `pricing.ts` — per-tier rates, optional per-division overrides, coaching rates, and RR behavior.
- `services.ts` — service names, descriptions, disclosures, and displayed starting rates.
- `socials.ts` — Discord, Messenger, Facebook, Instagram, and TikTok links. Empty links stay hidden.
- `testimonials.ts` — genuine client feedback only. The site shows a neutral empty state until entries are supplied.
- `faq.ts` — questions, policies, and service restrictions.
- `site.ts` — metadata, brand name, currency, and disclaimers.

Replace the placeholder deployment URL in `src/app/layout.tsx` before publishing so social preview URLs resolve to the production domain.

## Pricing behavior

Rank quotations are calculated in `src/lib/calculate-price.ts`, separate from the React UI. Each division crossed uses the configured price of the division being completed. Current RR reduces only the first division when proportional RR adjustment is enabled. Coaching uses the configured hourly rate. Invalid target ranks are rejected in the UI.

All values are estimates. Final pricing, availability, restrictions, and payment arrangements are confirmed manually. The site does not collect Riot account credentials.

## Deployment

Upload the generated `out/` directory to Cloudflare Pages or any static host. Use `npm run build` as the build command and `out` as the output directory.

This project is independently operated and is not affiliated with or endorsed by Riot Games.

# Sammydox Resources Nigeria Limited — Website

Frontend web application for **Sammydox Resources Nigeria Limited** (RC 9997683), built with React, TypeScript, Vite, and React Router.

## Project Structure

- `asset/` — Original owner-supplied assets (preserved untouched).
- `public/images/` — Cleanly cropped, web-optimised derivatives generated from approved `asset/` files.
- `src/config/site.ts` — Centralised company, WhatsApp, email, social media, and SEO configuration.
- `src/data/products.ts` — Typed product catalogue derived from verified assets.
- `src/data/assetManifest.ts` — Internal inventory mapping every file in `asset/`.
- `src/lib/whatsapp.ts` — Centralised `buildWhatsAppUrl()` helper and contextual enquiry templates.
- `src/pages/` — Route pages (`/`, `/about`, `/products`, `/products/:slug`, `/wholesale-distribution`, `/sourcing-importation`, `/contact`, `/privacy`, and 404).

## Owner Configuration Before Production Launch

Copy `.env.example` to `.env.local` (or configure environment variables in your static host) and set:

1. `VITE_WHATSAPP_NUMBER` — Official WhatsApp phone number in international digits without `+` or spaces (e.g. `2348012345678`). Until set, enquiry CTAs safely route to email instead of a broken WhatsApp link.
2. `VITE_SITE_URL` — Production domain origin (e.g. `https://sammydox.com`) and update `public/sitemap.xml` URLs to match the full production domain.
3. `VITE_CONTACT_EMAIL` — Confirm or update `SAMMYDOX@HOTMAIL.COM`.
4. `VITE_SOCIAL_*` — Verified official URLs for Facebook, Instagram, LinkedIn, TikTok, or YouTube (platforms left blank are hidden automatically).
5. `VITE_GSC_VERIFICATION` / `VITE_GA4_MEASUREMENT_ID` — Optional Google Search Console verification token and GA4 Measurement ID.

## Development & Build Commands

```bash
npm install
npm run dev
npm run typecheck
npm run lint
npm run build
```

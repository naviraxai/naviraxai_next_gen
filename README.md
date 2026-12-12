# Navirax AI – naviraxai.com

Company website built with **Next.js 15 (App Router, TypeScript)** as a static export and deployed on **Vercel** (Firebase Hosting also works). Leads are stored in **Cloud Firestore**, and usage is measured with **Google Analytics** (loaded only after consent).

## Quick start

```bash
npm install
npm run dev                  # http://localhost:3000
npm run build                # static export to ./out
```

## Project structure

```
src/
  app/                    Routes (one folder per page)
    layout.tsx            Root layout: fonts, metadata, header/footer, analytics
    page.tsx              Home
    about/ services/ industries/ innovation/ contact/ privacy-policy/
    sitemap.ts robots.ts manifest.ts not-found.tsx
    fonts/                Self-hosted Inter + Space Grotesk
  components/
    layout/               Header, Footer, PageHero, CtaBand, AnalyticsProvider (consent banner)
    sections/             Home sections (HomeHero, ServiceGrid, ProcessTimeline, IndustryChips)
    ui/                   Button, Icon, Reveal, SectionHeading, SpotlightCard
    visuals/              NeuralCanvas, HeroVisual, NMark, Marquee, RotatingWords
    forms/                ContactForm
  config/                 site.ts (business details & placeholders), navigation.ts
  content/                services.ts, industries.ts, innovation.ts (editable copy)
  lib/                    firebase.ts, analytics.ts, leads.ts, contact-schema.ts, seo.ts
  styles/                 tokens → base → animations → components → layout → sections → pages
  types/
public/img/               Logo, favicons, Open Graph image
firebase.json             Hosting config + security headers
firestore.rules           Leads: create-only with field validation; no public reads
```

## Editing content

- **Company details, email, phone, address, social links:** `src/config/site.ts`. Empty values show as amber `[placeholder]` text or as dimmed social icons.
- **Services, industries, innovation copy:** `src/content/*.ts`
- **Legal entity details:** `siteConfig.legal`, displayed on `/privacy-policy`. Have the policy reviewed by a lawyer.

## Deploy on Vercel (current setup)

1. Go to vercel.com → **Add New → Project** → import `naviraxai/naviraxai_next_gen`. The framework (Next.js) and `vercel.json` are detected automatically. No environment variables are required.
2. Click **Deploy**. Every push to `main` redeploys.
3. In **Settings → Domains**, add `naviraxai.com` and `www.naviraxai.com`. In GoDaddy DNS, add exactly the A and CNAME records that Vercel shows. Vercel redirects `naviraxai.com` to `www.naviraxai.com` (primary). Do not add a redirect in `vercel.json`; it would conflict and loop.

## Firebase setup (leads + analytics)

The Firebase web config is in `src/lib/firebase.ts`. It is public by design, and `NEXT_PUBLIC_FIREBASE_*` env vars override it.

1. Publish the Firestore rules. Either paste `firestore.rules` into **Firestore → Rules → Publish**, or run:
   ```bash
   npx firebase-tools login
   npx firebase-tools deploy --only firestore:rules
   ```
2. Restrict the API key. Go to Google Cloud console → APIs & Services → Credentials → Browser key, and allow these HTTP referrers: `naviraxai.com/*`, `www.naviraxai.com/*`, `*.vercel.app/*` and `localhost:3000/*`.
3. Optional: register App Check (reCAPTCHA v3), set `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` in Vercel, and enforce App Check for Firestore.

### Alternative: Firebase Hosting

`firebase.json` is ready: `npm run build && npx firebase-tools deploy --only hosting`.

### Where the data goes

- **Leads:** Firestore → `leads` collection. Each lead stores name, email, company, phone, service, message, consent, status `new`, landing page, referrer, UTM tags and a timestamp.
- **Analytics (after consent):** `page_view`, `cta_click`, `form_start`, `generate_lead`, `lead_error`. In GA4, mark `generate_lead` as a key event.
- Email alerts for new leads need Cloud Functions or the Trigger Email extension, and both require the Blaze plan. On the free plan, check the Firestore console, or use GA4 key-event alerts.

## Future expansion

Add a folder under `src/app/` for each new section, then add it to `mainNav` and `sitemap.ts`. Reserved routes: `/services/[slug]`, `/case-studies`, `/products`, `/ai-tools`, `/careers`, `/insights`, `/portal`, `/book`. A client portal can use Firebase Authentication, which is also free.

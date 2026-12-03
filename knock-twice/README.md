# Knock Twice Security Systems — website

Website for **Knock Twice Security Systems** (intended domain `knocktwice.ca`): residential security-camera, wireless-alarm and video-doorbell installation for Toronto, the GTA and nearby Ontario communities.

Built with **Next.js 16 (App Router), TypeScript and Tailwind CSS 4**. Nearly every page is pre-rendered as static HTML; the only server code is the estimate-form endpoint.

> This folder is a self-contained project. It lives beside the existing Coatform Painting site in this repository, which is untouched.

---

## Quick start

```bash
cd knock-twice
npm install
npm run dev            # http://localhost:3000
```

Production build and local preview:

```bash
npm run build && npm start
```

Checks:

```bash
npm run typecheck      # TypeScript
npm run lint           # ESLint
npm test               # unit tests (pricing maths, validation, config rules, rate limiting)
npm run launch-check   # what is still missing before launch
```

End-to-end verification (needs Playwright + Chromium; start the server first):

```bash
node scripts/mock-email-provider.mjs 4010 &
RESEND_API_KEY=test ESTIMATE_FROM_EMAIL="Website <website@knocktwice.ca>" RESEND_API_BASE_URL=http://localhost:4010 npm start &
MOCK=http://localhost:4010 node scripts/verify.mjs
```

---

## Where to change things

Everything the business might change lives in **`src/config/`**. Edit, commit and redeploy.

| What | File | Notes |
|---|---|---|
| Business name, email, **phone**, **hours**, social links, insurance, warranty wording, legal entity | `src/config/business.ts` | Leave a field `null`/empty until it is confirmed: the site then omits it. |
| **Prices** and whether they are public | `src/config/pricing.ts` | Change the numbers; set `published: true` to show them. Unit tests check the maths. |
| What every installation includes; assumptions and exclusions | `src/config/pricing.ts` | `includedInStandardInstall`, `pricingAssumptions`. |
| **Service areas** (on/off, draft/published, text, coordinates) | `src/config/locations.ts` | See below. |
| Services on/off, specialist services (wired cameras, monitoring, electrical), photo uploads, marketing opt-in | `src/config/services.ts` | Specialist services are off. Turn one on only once you can provide it. |
| Privacy retention periods and service providers named in the privacy policy | `src/config/privacy.ts` | |
| Map tile provider, analytics | `src/config/integrations.ts` | No analytics are installed. |
| Service page text and FAQs | `src/content/services.ts` | |
| Advice articles | `src/content/articles.ts` | |
| Policies | `src/content/legal.ts` | Built from the config, so they stay consistent. |

### Changing prices
1. Open `src/config/pricing.ts` and edit the numbers (e.g. `cameras.first: 149`).
2. When the owner approves publishing, set `published: true`.
3. Run `npm test`. The tests contain the current prices, so update `tests/pricing.test.ts` to match.

### Changing hours or contact details
In `src/config/business.ts`:
```ts
phone: { display: '416-555-0000', e164: '+14165550000' },
hours: [
  { days: 'Monday – Friday', opens: '08:00', closes: '18:00' },
  { days: 'Saturday', opens: '09:00', closes: '15:00' },
],
responseStatement: 'We usually reply within one business day.',
```
Only add a phone number that is answered. `threeHourResponseGuarantee` stays `false` unless you can honour it every time.

### Adding, hiding or publishing a service area
In `src/config/locations.ts`, each area has:
- `enabled` — `false` removes it from the site entirely.
- `status` — `'draft'` pages exist but are **noindex** and are left out of the sitemap; `'published'` pages are indexable.
- `factsReviewed` — set to `true` after checking the local facts against the municipality's official website.
- `intro`, `local`, `communities`, `tags` (which add practical "things to consider" sections) and optional `extraFaqs`.

To add an area, copy an existing entry, give it a new `slug`, write **original** local content and use the municipality's published centre coordinates. Don't create pages that only swap the city name.

North York, Scarborough, Etobicoke, East York and York are sections of the Toronto page (`torontoCommunities`), with short URLs such as `/service-areas/scarborough` redirecting to them. They don't have their own pages because there isn't yet enough distinct content to justify them.

---

## Deployment (not done — needs your authorisation)

Nothing has been published and no services have been bought. When you are ready:

1. **Host**: Vercel or Netlify both work. Set the project's root directory to `knock-twice/`.
2. **Environment variables** (see `.env.example`), in the host dashboard and never in code:
   - `SITE_MODE=production`, only for the real launch. Every other deployment stays noindex.
   - `RESEND_API_KEY`, `ESTIMATE_FROM_EMAIL` (a sender on a domain verified in Resend) and optionally `ESTIMATE_TO_EMAIL`.
   - `GOOGLE_SITE_VERIFICATION` / `BING_SITE_VERIFICATION` (optional; DNS verification also works).
3. **Domain**: point `knocktwice.ca` at the host and redirect `www.knocktwice.ca` → `knocktwice.ca` in the host's domain settings.
4. After the deploy, submit a real estimate request and confirm it arrives at `info@knocktwice.ca`.
5. Submit `https://knocktwice.ca/sitemap.xml` in Google Search Console.

---

## How the estimate form works

- Four steps (project → home → contact details → review). Without JavaScript it falls back to a single long form that still works.
- Validated twice: in the browser for helpful messages, and on the server with a strict schema (`src/lib/estimate.ts`). Unknown values, oversized input and control characters are rejected.
- Delivery: the server emails the request to the business inbox through Resend (`src/lib/email.ts`). **The website keeps no database of inquiries**, and retention is handled in the mailbox (see `src/config/privacy.ts`).
- If email isn't configured or the provider fails, the visitor sees **"Your request was not sent"** with the email address and a copy of their answers. A success message is shown only after the provider accepts the email.
- Spam and abuse: hidden honeypot field, minimum fill time, same-origin check, 32 KB body limit, and per-IP rate limits (5 per 10 minutes, 20 per day). The limiter is in-memory per server instance; for stronger protection add your host's firewall/rate-limit rule for `/api/estimate`.
- The form never asks for alarm codes, passwords or other credentials, and nothing personal is put in URLs.
- **Photo uploads are deliberately not built.** Enabling them needs private object storage (e.g. S3/R2 with signed uploads), server-side type and size checks, malware scanning and a retention policy. Until then the option stays hidden.
- Professional-monitoring questions and a marketing opt-in (unchecked, separate, optional) appear automatically if those options are enabled in `services.ts`.

## Security

- Secrets live only in server-side environment variables. Nothing secret reaches the browser.
- Headers (`next.config.ts`): Content-Security-Policy, HSTS, `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, COOP. `X-Powered-By` is removed.
- CSP: no third-party scripts. The only external resource is map tiles, which load only after the visitor clicks "Show interactive map". `script-src` includes `'unsafe-inline'` because statically rendered Next.js pages use inline bootstrap scripts. The stricter alternative is a nonce-based CSP via `proxy.ts`, but that forces every page to render dynamically (slower, no CDN caching). The site renders no user-generated content, so the static approach is a reasonable trade-off.
- Dependencies: next, react, zod, leaflet, server-only. `npm audit` reported 0 vulnerabilities at build time.
- No login, admin area or database. Less to attack.

## Accessibility and design notes

- 18px base type (Atkinson Hyperlegible Next for body text, chosen for readability; Newsreader for headings), AA contrast, visible focus, a skip link, labelled fields with an error summary, reduced-motion support, and buttons and form controls at least 44px tall.
- The illustrations are original line drawings, not stock photos, so they can't be mistaken for completed jobs or specific products. To add photography later, use only images you have the rights to. Label stock images as illustrative, and use photos of real jobs only with the customer's permission.
- Logo files (`public/brand/`) are cut from the supplied logo: transparent dark/ivory versions, a horizontal lockup for the header, the mark alone for icons, and the Open Graph image.

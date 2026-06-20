# StudyPath Europe

A modern, production-quality demo platform helping international students discover public universities in **Germany & Austria**, search courses, get career guidance, check eligibility, and generate leads for admissions support.

Positioned as a **student acquisition & guidance platform** — lead-capture and consultation CTAs are present on every page.

## Tech Stack

- **Next.js 15** (App Router) · **TypeScript** · **Tailwind CSS**
- **shadcn/ui-style** components (Radix primitives) · **Lucide** icons
- **Framer Motion** animations · **Zustand** (localStorage persistence)
- SEO: per-page metadata, OpenGraph, `sitemap.xml`, `robots.txt`
- Fully responsive, mobile-first, accessibility-minded

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home — hero search, why Germany/Austria, popular universities & courses, career section, stats, testimonials, FAQ, lead capture |
| `/courses` | Course search with filters (country, degree, field, language, tuition, duration) over **54 mock programs** |
| `/universities` + `/universities/[id]` | University directory & detail pages |
| `/career-guidance` | 5-step career recommendation wizard with progress + results (courses, unis, salary, study path) |
| `/eligibility` | Instant eligibility checker (status, costs, programs, next steps) |
| `/compare` | Germany vs Austria comparison with animated charts |
| `/dashboard` | Student dashboard — saved courses/universities, assessments, consultation requests, application checklist |

## Lead Generation

- Reusable `LeadForm` + `LeadDialog` (modal) used across the site
- CTAs: *Book Free Consultation · Talk to an Advisor · Download Study Guide · Get Personalized Recommendations*
- Persistent floating "Talk to an advisor" button + nav CTA
- Success confirmation screens; leads mirrored to the dashboard (localStorage)
- **Server-side delivery to Google Sheets** via `POST /api/leads` (validation + bot honeypot)

### Lead capture setup (Google Sheets)

Leads submitted through any form are sent to `app/api/leads/route.ts`, which validates
them and forwards each one to a Google Apps Script Web App that appends a row to your Sheet.
Until the webhook is configured the API still returns success and logs a warning, so the
demo keeps working — no lead leaves the browser until you connect a Sheet.

**1. Create the Sheet + script**
1. Create a Google Sheet.
2. `Extensions → Apps Script`, delete the boilerplate, and paste `scripts/google-apps-script.gs`.
3. *(Optional)* set `SHARED_SECRET` in the script to a random string.

**2. Deploy as a Web App**
1. `Deploy → New deployment → Web app`.
2. Execute as **Me**, access **Anyone**. Copy the `…/exec` URL.

**3. Point the app at it** — create `.env.local` (see `.env.local.example`):
```bash
GOOGLE_SHEETS_WEBHOOK_URL=https://script.google.com/macros/s/XXXX/exec
GOOGLE_SHEETS_SHARED_SECRET=   # must match SHARED_SECRET if you set one
```
Restart `npm run dev`. New submissions now append rows (Submitted At, Name, Email, Phone,
Country, Course, Destination, Type) to the Sheet automatically.

## Getting Started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # run the production build locally
```

> Demo / proof-of-concept. All data is mock data for illustration.

## Deployment

The app is a standard Next.js 15 App Router project — it runs on any platform that
supports Node.js. **Vercel** (made by the Next.js team) is the simplest.

### Deploy on Vercel (recommended)

1. Push to GitHub (already done: `github.com/swali78/studyeurope`).
2. Go to **[vercel.com](https://vercel.com) → Add New → Project → Import** the repo.
3. Vercel auto-detects Next.js — no build config needed. Click **Deploy**.
4. You get a live URL like `https://studyeurope.vercel.app` to share with the client.

### Environment variables (production)

`.env.local` is **not** committed, so set the lead-capture vars in your host before
real leads can reach the Sheet. On Vercel: **Project → Settings → Environment Variables**.

| Variable | Required | Description |
|----------|----------|-------------|
| `GOOGLE_SHEETS_WEBHOOK_URL` | for live leads | Apps Script Web App `…/exec` URL (see *Lead capture setup*) |
| `GOOGLE_SHEETS_SHARED_SECRET` | optional | Must match `SHARED_SECRET` in the Apps Script |

Add them to the **Production** (and Preview, if desired) environment, then **redeploy**.
Until they're set the site still works — submissions succeed and log a warning instead of
writing to the Sheet (graceful fallback).

### Other hosts

Any Node host works (Render, Railway, Netlify, a VPS, etc.):

```bash
npm install
npm run build
npm start         # serves on $PORT (default 3000)
```

Set the same environment variables in the host's dashboard. No database is required —
state is client-side (localStorage) and leads are delivered to Google Sheets.

### Build check

```bash
npm run build     # should complete with no type or lint errors
```

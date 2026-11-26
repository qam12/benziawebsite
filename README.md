# BANZIA — Emotes & Character Design Website

The BANZIA website, built in the "Live Chat" direction: Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4 and Framer Motion. It's ready to deploy on Vercel.

## What's inside

| Section | What it does |
|---|---|
| Hero | An animated stream chat filled with BANZIA emotes, plus floating emote stickers |
| Emote playground | Visitors tap an emote and see it at 28, 56 and 112 px, in light and dark chat |
| Sticker wall | The portfolio, filterable by category, with a full-screen preview (keyboard arrows and swipe on mobile) |
| Packs | Three example packs. Clicking one preselects it in the form |
| About | A short studio intro and the category counts |
| Commission form | Sends an email through Resend, or falls back to opening the visitor's email app |

SEO and sharing are built in: page titles and descriptions, an Open Graph share image, a favicon, `sitemap.xml`, `robots.txt` and JSON-LD structured data. Animations are turned off for visitors who prefer reduced motion. All images go through `next/image` (AVIF/WebP, lazy-loaded).

---

## 1. Run it locally (optional)

Requires Node.js 18.18 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## 2. Deploy to Vercel

### Option A: GitHub + Vercel (recommended, auto-deploys on every push)

1. Create an empty repository on GitHub, for example `banzia-website`.
2. In this folder, run:
   ```bash
   git init
   git add .
   git commit -m "BANZIA website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/banzia-website.git
   git push -u origin main
   ```
3. Go to https://vercel.com/new, choose **Import Git Repository** and pick the repo.
4. Vercel detects Next.js on its own. Click **Deploy**. About a minute later you get a live `*.vercel.app` link.

### Option B: Vercel CLI (no GitHub)

```bash
npm i -g vercel
vercel          # first run: log in and link the project (preview deploy)
vercel --prod   # production deploy
```

### After the first deploy

- **Project → Settings → Environment Variables**: add the variables below, then redeploy.
- **Project → Settings → Domains**: add a custom domain if you have one.

## 3. Environment variables

| Name | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Yes | Your live URL, e.g. `https://banzia.com`. Used for SEO, the sitemap and share links |
| `RESEND_API_KEY` | For the form | API key from https://resend.com (free tier available) |
| `INQUIRY_TO_EMAIL` | For the form | The inbox that receives commission requests |
| `INQUIRY_FROM_EMAIL` | Optional | Sender address. Use a domain you have verified in Resend |

Without the Resend variables, the form still works: it opens the visitor's email app with the message already filled in.

## 4. Before launch: fill in the placeholders

- [ ] `src/lib/site.ts`: your **email** and **social links** (currently `[YOUR EMAIL]` and `#`)
- [ ] `src/lib/packs.ts`: replace each `[YOUR PRICE]`
- [ ] `src/components/About.tsx`: replace `[Add a short paragraph about yourself here.]`
- [ ] `src/lib/portfolio.ts`: check the piece titles. Some, like "Spider queen" and "Twin wings", are descriptive stand-ins
- [ ] `public/emotes/`: the 10 hooded emotes were cut out of the preview sheet automatically. Replace them with your original transparent PNG or WebP exports for perfectly clean edges (keep the names `e0.webp` … `e9.webp`, or edit `src/lib/emotes.ts`)

## 5. Adding or changing artwork

1. Export the image as `.webp`, about 1400 px on the long side, and put it in `public/work/`.
2. Add an entry in `src/lib/portfolio.ts`:
   ```ts
   { slug: "my-new-piece", title: "My New Piece", category: "Logos", width: 1400, height: 1400, alt: "Describe the image" },
   ```
   `slug` must match the file name. `category` must be one of `Emotes`, `Logos`, `Characters`, `Ref sheets`, `3D`.
3. Commit and push. Vercel redeploys automatically.

To rename or add categories, edit the `categories` list at the top of `src/lib/portfolio.ts`.

### Do you need a CMS?

Not yet. Adding artwork is a two-line change. If the portfolio grows past about 100 pieces, or someone without Git access will manage it, move `portfolio.ts` into a headless CMS such as Sanity (free tier, image hosting included). The components already read from a single data list, so the swap is small.

## Project structure

```
src/
  app/          layout, page, SEO routes, share image, favicon, /api/inquiry
  components/   Header, Hero, ChatWindow, Playground, StickerWall, Lightbox, Packs, About, Commission, CtaBand, Footer, Logo
  lib/          site.ts (settings), portfolio.ts, emotes.ts, packs.ts
public/
  work/         portfolio images (.webp)
  emotes/       transparent emotes (.webp)
```

## Brand tokens

| Token | Hex | Use |
|---|---|---|
| cream | `#FFF4E6` | page background |
| ink | `#1A1220` | text, dark surfaces |
| coral | `#FF5C5C` | logo, CTA band |
| coral-deep | `#E8384F` | primary buttons, accent text |
| butter | `#FFD23F` | highlights, badges |
| mint | `#3DD9B3` | secondary accent |

Fonts: **Bricolage Grotesque** (display) and **Inter** (body), self-hosted with `next/font`.

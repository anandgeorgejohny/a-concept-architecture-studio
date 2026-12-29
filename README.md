# A CONCEPT Architecture Studio — Website

> **Let's begin with A Concept!**
> Architecture · Interior · Landscape — Wayanad, Kerala, India
> Founded by Ar. Amal Benny · [@a_concept_studio_](https://www.instagram.com/a_concept_studio_)

A complete, production-ready website package: cinematic dark-charcoal/cream design built
around the studio's diagonal-A logo mark, liquid-glass navigation and buttons, 3D-tilt
spotlight project tiles, a drag carousel, animated cursor, theme toggle, and a working
enquiry backend with a protected studio inbox.

## v10 — AAKRITI + FORMA reference adaptation

- Hero: right-side stacked glass cards with honest facts only (Vanitha Veedu cover /
  22 featured projects / Wayanad, Kerala). No borrowed stats, years, ratings or places.
- FORMA condensed editorial section titles (Oswald added as 4th family), thin-rule
  labels, numbered selected work (01–04, location, View Project), "LET'S BUILD
  SOMETHING TIMELESS." finale with Start a Project outline button.
- AAKRITI compositions merged into existing sections (no duplication): "Inspired by
  purpose. Driven by detail." about split + 3 principles + More About, tall glass
  service cards, 4-card selected row + Explore All, GOPURA featured split, testimony
  band (quote + reel, no invented rating), extraordinary-together CTA + Book
  Consultation pill + contact. Dark-first, blended alternating shades, intro film,
  proof-early, status honesty and illustrative labels all preserved.

## v6 — target hero, fog shades, no scroll-jacking

- **Hero matched to Anand's target image**: rounded frame with cream border, black logo
  pill + cream pill nav (Home, About, Projects, Services, Process, Journal, Contact) +
  black DARK/LIGHT pill + Start a Project pill. Three pixel-aligned layers (background,
  giant solid soft-white `A CONCEPT` with extra space after the A and mask fade, repaired
  sky-removed foreground cutout with clean roof edges), bottom-left "Where Vision Meets
  Built Reality" with View Portfolio / Book a Consultation, circular STEP INSIDE
  bottom-right. No proof chips in the hero. Dark theme (night hero) is the first-visit
  default regardless of OS preference; the toggle switches to light and the visitor's
  choice is remembered on return visits.
- **Fog/shade gradient transitions between every section** (home + sub-pages).
- **All GSAP pinning removed** — no duplicated hero, endless loop or black void; the
  project filmstrip is a native horizontal snap-scroll/drag row with progress. Header
  gradient scrim; Lenis smooth scroll retained.
- **Grounded copy only**: honest stats (3 disciplines, 22 featured projects, 1 Vanitha
  cover, 1 Volume Zero feature), manifesto, disciplines, 5-step process, philosophy
  cards, mission verbatim, real proof/testimony/minister sections, 22 real projects.
- Imagery stays text-only in git: base64 in `assets-src/`, decoded to `public/media/`
  by `scripts/prepare-assets.mjs` on prebuild/predev.

## v3 — glass hero + smooth-scroll animation system

- **Hero redesigned** — full-viewport film (Ken Burns, dark cinematic grade, fog base)
  with giant frosted-glass `A CONCEPT` letterforms (layered blurred-image glyph fill +
  translucent cream/bronze fill + specular stroke edge + animated shine sweep), a real
  backdrop-blur glass ring cropped at the right edge, script *wayanad*, liquid-glass
  Sebastian Residence fact card, hotspot dots, corner meta, and a black poster band below
  (statement, stacked `LET'S BEGIN WITH A CONCEPT.`, honest stats, real project index).
- **Mouse parallax depth** — background, glass letters, ring, script, card and light beam
  move at different lerped rates.
- **Pinned scroll-out** — hero pins while the film zooms, glass letters scale/expand/blur/
  fade and fog rises (GSAP ScrollTrigger scrub; shorter pin on mobile).
- **Lenis smooth scrolling** synced to GSAP ScrollTrigger (anchors offset for the pill
  nav; fully disabled under `prefers-reduced-motion`).
- **Scroll effects everywhere** — pinned horizontal-scroll project collection on desktop
  (swipe row on mobile) with progress bar, velocity-reactive marquee, manifesto words
  illuminating on scrub, giant words drifting sideways, inner-image parallax, page-hero
  background parallax with glass titles, footer mega-word scrub, bronze scroll-progress
  line, nav that shrinks/intensifies on scroll, magnetic liquid-glass buttons, 3D tilt
  tiles with slide-up glass labels, animated cursor.
- New deps: `lenis`, `gsap` (text-only, push-safe). Version 3.0.0.

## v2 — typographic-cinematic design

Giant typography as architecture, translated from poster/editorial references into
A CONCEPT's own identity (no reference names, copy or stats reused):

- **Poster hero** — enormous image-filled `A CONCEPT` (Anton, background-clip text over
  the hero film), vertical glass-stripe overlay that drifts in and shifts with the mouse,
  script *wayanad* accent, statement bottom-left, stacked `LET'S BEGIN / WITH A / CONCEPT.`
  headline bottom-right, honest stat row (3 disciplines · 8 featured projects · 90 Instagram
  posts · 3.5k community) and a real-project index row.
- **Image-letter manifesto** — a giant forest-filled `A` with script *slow living*.
- **Fog section** — mist/duotone shade with a cropped, faded `WAYANAD` mega-word.
- **Featured project** — `SEBASTIAN` in giant cream type, script *residence*, liquid-glass
  fact card and pulsing hotspot dots (breeze / shade / green).
- **Font effects everywhere** — kinetic letter reveals, image-masked service numerals
  (01/02/03), animated shade-gradient process numerals and footer mega-word, outlined
  echo type on page heroes, vertical labels, film grain + vignette + diagonal light beam.
- Inner heroes (Projects/Services/Studio/Contact/project details) share the same system:
  image-filled giant title, script accent, glass stripes, corner meta.
- Fonts: Anton (giant type) + Pinyon Script (accents) + Oswald/Fraunces/Inter, via
  `next/font`. Dark charcoal default / cream light toggle; reduced-motion and
  save-data fallbacks preserved; mobile-first with clamp/vw type scaling.

## Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS 4**, **Framer Motion**, **GSAP + ScrollTrigger**, **Lenis** smooth scroll, **Lucide** icons
- Optional **Postgres** persistence for enquiries (`pg`)
- No binary assets in the repo — the logo is a hand-built inline SVG, imagery/video are
  remote URLs, so the whole package pushes cleanly as text.

## Pages

| Route | What it is |
|---|---|
| `/` | Preloader (diagonal draw), video hero, manifesto, selected work, drag carousel, featured project, services, process, studio, Instagram strip, enquiry CTA |
| `/projects` | All 8 real studio projects with category filter (Residence / Interior / Workspace / Holiday Home) |
| `/projects/[slug]` | Detail page per project with facts and a link to the studio's Instagram post |
| `/services` | Architecture, Interior, Landscape + the 5-step process |
| `/studio` | About the studio and founder Ar. Amal Benny |
| `/contact` | Enquiry form + call / WhatsApp / email / Instagram |
| `/admin` | Enquiry inbox, protected by `ADMIN_TOKEN` |
| `/api/enquiries` | POST — validated, honeypot + rate-limited enquiry intake |
| `/api/admin/enquiries` | GET — token-protected enquiry list |
| `/api/health` | Health/config check |

Real projects included: MOON Residence (Wayanad), Sebastian Residence (Sulthan Bathery,
2,950 sq.ft), Holiday Home Kenichira, Olivet Villa (Nadavayal), Shamnad Residence
(Mananthavady, 3,300 sq.ft interiors), N Kreatives workspace (Wayanad), Vinu & Nisha
Residence (Kochi, 2,250 sq.ft — architecture by A CONCEPT Studio, interiors by Atmofic
Interiors, featured by Volume Zero), Sojet Residence. Every project links to the studio's
original Instagram post.

## ⚠️ Imagery note — read before launch

Photography and hero video are **illustrative stock atmosphere** (Unsplash/Pexels), **not**
the studio's actual project photography. Before public launch, replace them with the
studio's real photos:

1. Put real photos in `public/projects/<slug>/…` (or any CDN).
2. Update `image` / `gallery` URLs in [`lib/data.ts`](lib/data.ts) — that one file drives
   every card, detail page, the Instagram strip and OG images.
3. If using a new image host, add it to `images.remotePatterns` in `next.config.ts`.
4. Hero video/poster URLs live in `imagery` in `lib/data.ts`; swap in a real project film
   (desktop + a lighter mobile file) when available.

Also still to supply: studio street address (footer/contact currently say "Wayanad, Kerala"),
custom domain, and founder portrait if desired (studio page currently uses atmosphere imagery).

## Run locally

```bash
npm install
cp .env.example .env.local   # set ADMIN_TOKEN at minimum
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

## Environment variables

| Variable | Required | Purpose |
|---|---|---|
| `ADMIN_TOKEN` | For `/admin` | Long random secret that unlocks the enquiry inbox. Without it, `/admin` stays locked (graceful message) and the API returns 503. |
| `DATABASE_URL` | Optional | Postgres connection string (Neon/Supabase/Vercel Postgres). The `enquiries` table is auto-created. Without it, enquiries are kept in server memory (cleared on restart) and visitors are offered a pre-filled WhatsApp message to +91 80864 64622 as the reliable channel. |
| `NEXT_PUBLIC_SITE_URL` | Optional | Canonical URL for sitemap/OG, e.g. `https://aconceptstudio.in`. Defaults to the Vercel preview domain. |

## Deploy on Vercel

1. Push this repo to GitHub (repo name: `a-concept-architecture-studio`).
2. In [Vercel](https://vercel.com), **Add New → Project → Import** the repo. Framework
   preset "Next.js" is auto-detected; no build settings to change.
3. Add environment variables: `ADMIN_TOKEN` (choose a long random secret), and optionally
   `DATABASE_URL` + `NEXT_PUBLIC_SITE_URL`.
4. Deploy. Then check `/api/health`, send a test enquiry from `/contact`, and unlock
   `/admin` with your token to see it.
5. Add the custom domain under **Project → Settings → Domains** when ready, and set
   `NEXT_PUBLIC_SITE_URL` to it, then redeploy.

## Contact facts used

- Phone / WhatsApp: **+91 80864 64622**
- Email: **aconceptcareer@gmail.com**
- Instagram: **@a_concept_studio_** · Founder: **Ar. Amal Benny** (@ar.amal_benny)
- Base: Wayanad, Kerala, India


## v4 cinematic-smooth
More cinematic scenes (glass hero film, featured zoom-to-full-bleed, horizontal filmstrip, fog scene, hover-swap services, full-bleed CTA) with engineered smoothness: native-feeling Lenis (lerp .09, syncTouch off), short pins, scrub .6, transform/opacity-only scroll effects, CSS marquee, video pause offscreen + preload metadata, reduced backdrop-blur/grain/shine repaints, FORMA editorial selected-work grid, EcoDream glass chips.

## v5 — attached design + real proof (2026-12-27)
Cream editorial composition from Anand's attached redesign (Montserrat + Cormorant Garamond + Manrope, day/night layered hero with giant A CONCEPT sandwiched between background and sky-removed foreground), elevated with Lenis + GSAP cinematic scroll. Proof placed early: GOPURA Vanitha Veedu cover, Govind Padmasoorya & Gopika Anil video testimony (official Instagram embed, click-to-load facade), Kerala Agriculture Minister Shri T. Siddique appreciation at N Kreatives, Volume Zero feature. Project index expanded to 22 real projects, each linking its Instagram post. Imagery extracted from the attached design, enhanced (Lanczos upscale where small, sharpen/colour polish) and stored as base64 text in `assets-src/`; `scripts/prepare-assets.mjs` (prebuild/predev) decodes to `public/media/` (gitignored). Instagram embeds load only on click for performance.


## v7 — Alternating section shades (blended, no dividing lines)

Sections cycle `data-shade="1" -> 2 -> 3 -> 4 -> 1...` down every page; no two
adjacent plain sections share a colour. Tokens in `app/globals.css`:
dark `#070707` black -> `#232320` dark grey -> `#0c100d` green-charcoal ->
`#1e1811` warm charcoal; light `#f5f1e8` cream -> `#ede9df` -> `#dde2cd`
sage-cream -> `#eeddc2` warm sand. Each `.shade-section` background gradient
blends in from the previous shade and out into the next over ~120-205px, so
boundaries dissolve instead of dividing like a line. Dark cinematic scenes
(`.shade-scene`) keep imagery and blend their edges into neighbouring shades;
the footer continues the cycle from the page's last section. New sections:
add `shade-section` + the next `data-shade` in cycle.

## Intro film

Anand's logo-reveal video plays once per session as a full-screen intro (skip via button, tap, or Esc; skipped automatically for reduced-motion/save-data). Source lives in `assets-src/intro.mp4.b64.txt` (+ `intro-poster.webp.b64.txt`) and decodes to `public/media/` at build via `scripts/prepare-assets.mjs`. Footer has a subtle "Replay intro" link.

## v9 — Audit implementation (27 Dec reports, applied 2026-12-28)

Point-by-point disposition of the forensic audit (F-01…F-14), creative
restructuring (Concept C Editorial Luxury) and technical blueprint, within
Anand's settled directives (target pill-nav hero, alternating blended shades,
cinematic smooth effects, intro film, proof early, 22 real projects).

- F-01 status/provenance: `status` vocabulary in `lib/data.ts` (Completed =
  GOPURA only, Proposed = Dharan, Interior works = Shamnad; absence = not
  stated), Atmofic Interiors credit on Vinu & Nisha, illustrative labels in
  hero alt/caption, cards, detail facts and gallery.
- F-02 enquiry honesty: storage failure returns 503 + WhatsApp handoff (never
  "received"); without `DATABASE_URL` the API returns 202 `delivery:"temporary"`
  and the UI says "One more step — send on WhatsApp"; with Postgres, 201
  `delivery:"stored"` with reference. Body-size/content-type checks,
  idempotency key, no-store headers. Health endpoint returns only `{ok:true}`.
  Admin token is memory-only (no web storage) with a Lock action.
- F-03/F-05 filters: categories derived from data (no empty Commercial),
  `aria-pressed` buttons, live result count, empty state with reset.
- F-04 gallery: APG modal focus entry/trap/Escape/restore, live caption.
- F-06/F-07 consolidation: architecture threshold plate before proof (proof
  still early), full 16-project index and repeated minister section removed,
  HeroBand project links removed; filmstrip kept as the cinematic discovery
  surface, archive at /projects.
- F-08 reduced-motion/no-JS: Reveal/Kinetic/Counter honour reduced motion,
  noscript + `scripting:none` baselines keep content visible, intro skipped.
- F-09 fonts: 8 families -> 3 (Montserrat display, Manrope body, Cormorant
  Garamond italic accent).
- F-10 metadata: canonicals per route, JSON-LD, OG alt; production domain
  still needs owner confirmation — set `NEXT_PUBLIC_SITE_URL` (deploy works
  without it; it only fixes canonical/sitemap host).
- F-11 counters render the real value server-side; animation is decoration.
- F-12 service cards/footer link to `/services#<slug>` anchors.
- F-13 journal clarified as stories/site diary opening real pages + Instagram;
  no article archive is implied.
- F-14 hero: Next Image responsive layers, priority only on the day layer.
- New `/privacy` notice (retention period flagged for studio confirmation).

Optional setup stays optional: deploy as usual from Git/Vercel.
`ADMIN_TOKEN` unlocks the /admin inbox; `DATABASE_URL` makes enquiries
durable. Without them the site works fully and the form hands off to WhatsApp
honestly instead of claiming receipt.


## v11 — real studio assets

Studio-supplied original assets integrated majorly: GOPURA (Vanitha cover, founder photo, local testimonial film), Sebastian, Olivet (transparent-house hero foreground), Meadow→Dawn Meadow, N Kreatives, Vinu & Nisha, Sojet, plus new FarmHouse, Paryappanal House, Prabhu Residence, Tejas Residence, Resort Wayanad (incl. Hospitality Project imagery, same project) and Unique Inn — 22 projects total. Concept studies (Mr. Phillip / Ms. Sheela / Concept 1–2) on /studio. Projects without supplied assets remain labelled illustrative. New base64 assets ~7.7 MB in assets-src/real-*; push in subsets.

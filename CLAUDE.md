# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Multi-page React 19 + TypeScript + Vite website for Odylytics, an AI firm (v4). Dark by default; visitors can pick the light theme in the settings menu. Fonts: Hanken Grotesk (headings/UI), Source Serif 4 (body), Archivo (hero headline only, a 14 KB cut in `src/fonts/`), JetBrains Mono (labels, rendered as orange [ BRACKETED ] tags by `.label`); no italics. Source-of-truth documents in the repo root:

- `REDESIGN_BRIEF.md` — sitemap, nav, page content, footer and legal plan, open questions.
- `DESIGN_GUIDELINES.md` — type, colour tokens, shape, patterns (v4).
- `CONTENT_OUTLINE.md` — superseded v1 outline, history only.
- `docs/MEMBER_LOGIN.md` — how the member login works, how to switch it on and extend it.
- `docs/LEGAL_BASIS.md` — the law behind each promise on the legal pages, and what in the code keeps it true.

## Commands

```bash
npm install
npm run dev
npm run build # tsc -b then vite build
npm run lint # oxlint
npm run check:csp # after a build: the inline script still matches the hash in vercel.json
npm run preview
```

No test suite. CI-equivalent verification is `npm run lint && npm run build && npm run check:csp`.

## Code architecture

`src/main.tsx` mounts `<App />`. Runtime deps: React, `@supabase/supabase-js` (lazy, member login and editable content), `lenis` (smooth scroll), `three` (hero Hyperspeed road, lazy-loaded), `@vercel/analytics` (loaded only after cookie consent).

- Routing: `useRoute` is a hash router that returns a path (`#/product/climate-tech` → `/product/climate-tech`). `App.tsx` maps paths to pages: `/`, `/product/{climate-tech,accessibility,fintech,incoming}`, `/research`, `/research/{ongoing,accomplished}`, `/team/{co-founders,partners,resources}`, `/team/<slug>` (profile), `/blog`, `/blog/<id>` (posts with a `body`), `/contact`, `/login`, `/login/forgot`, `/login/new-password`, `/admin`, `/legal`, `/legal/<slug>`. Unknown routes and any pathname other than `/` render `NotFound`; a Vite plugin copies `dist/index.html` to `dist/404.html`.
- Loading: Home is in the main bundle; every other page is its own chunk (`src/pages/chunks.ts`, used through `page()` in `App.tsx`). `main.tsx` loads the chunk of the first route before rendering, `PageTransition` loads the next one while its curtain is down, and the common pages are prefetched when idle. Keep big or rarely used code out of the main bundle: legal text (`legal.docs.ts`), translations, three.js, Supabase. Hashed files go to `/_app/` and are cached for a year; `/assets/` is cached for a day, so rename an image when you replace it.
- `src/layout/` — `Nav` (Product / Research / Team dropdowns, Blog, Login, Get in touch; mobile drawer), `Footer` (always dark; seven link columns covering every legal page), `PageTransition` (full-screen glitch cut when the first path segment changes; intercepts `#/…` link clicks, skipped under reduced motion), `OfflineScreen` (full-screen notice when the connection drops, dismissable), `ErrorBoundary` (per-route crash screen), `Consent` (first-visit banner + settings dialog; `lib/consent.ts` stores the choice; analytics inject only after yes; `openConsentSettings()` opens the dialog from the footer).
- `src/pages/` — one file per page group. System screens (404, offline, error) share `components/StateScreen.tsx` and its line illustrations. `Home` opens with `Hero` (pinned scroll intro: `components/Hero.tsx` + `Hyperspeed.tsx`; `INTRO` stages set `--hero-track`; copy fades out, then the road boosts; reduced motion collapses the track; `.aurora` is the no-WebGL fallback), the headline types itself on load, then partner `LogoLoop`, pillars, impact band (three stats with gradient rules and hover, `Contours` topographic background), a 'how it works' section (`HeroArt` circuit SVG), product cards (`DemoVideo` loads near the viewport and plays only while visible), solutions logo loop, prizes, testimonials, team row, blog, work block, closing CTA with team photo.
- Research (Anthropic-style index; it shows research only, never products or prizes, and has no Accomplished page): `src/data/research.ts` holds the framework. Add a paper, report, dataset or project by appending one object to `ENTRIES` (see the comment at the top of the file); `status: 'Published'` lists it on Research > Publications and Overview, `'Ongoing'` on Research > Ongoing, `featured: true` shows it as a large card. Each entry gets its own page at `#/research/<slug>` (question, then its `sections` in order, then BibTeX once published; what is not written yet is left out). Entries without a photo get a generated pattern tile per area. Until the first published entry exists, Publications says so and Overview lists the ongoing projects. Components in `components/ResearchBits.tsx`, pages in `pages/Research.tsx`.
- `src/data/site.ts` — nav, product groups (which solutions sit in Climate-tech / Accessibility / Fintech / Incoming), research copy (`ONGOING`, `ACCOMPLISHED`), partner notes, resources, footer columns, legal registry (`LEGAL_ENTRIES`: titles and summaries only). `src/data/content.ts` — solutions, prizes, partners, testimonials, team, advisors, posts, FAQ, contact. `src/data/legal.ts` (Privacy, Terms, Cookies) and `src/data/legal.extra.ts` (the other eleven policies) hold the legal text, joined by slug in `src/data/legal.docs.ts` (imported only by `pages/Legal.tsx`): working drafts, have counsel review before publishing. When the site starts to store, send or measure something new, change the policies in the same pull request (`docs/LEGAL_BASIS.md`; `UPDATED` and `VERSION` in `legal.ts`). Placeholders marked `TODO(content)` need real input; grep before shipping.
- Team profiles (`pages/TeamProfile.tsx`, `.member*` styles) are one template with the same four sections for everyone: About, Focus, Background, Highlights. The `TeamMember` type sets the limits (one-sentence bio, exactly three focus lines, up to four rows per list, links in a fixed order). Reuse the shared rows (`AI_DEGREE`, `EPICS_PRIZE`, …) so the same degree or prize reads the same everywhere. Never fill a gap with 'Updating soon' or a guess; that goes for the whole site: leave a row or section out until it is known.
- Blog posts: a `Post` with a `body` opens its own page and `href`/`cta` become the button at the end; without one, the card links straight to `href`. When a product or prize is added, also update the counts in `site.ts` (pillars, press facts, footer statement), the FAQ, the footer tagline and their keys in `i18n.ts`.
- Copy: concrete and checkable. Say what a thing does, who it is for and what state it is in; no slogans that would fit any company. A testimonial from someone who also advises Odylytics says so in `role`. Changing an English UI string means changing its key in `i18n.ts`.
- Security headers live in `vercel.json`. The CSP is report-only for now and pins the SHA-256 hash of the inline motion script in `index.html`; if that script changes, `npm run check:csp` fails and prints the new hash.
- Members: `#/login` and `#/admin`; read `docs/MEMBER_LOGIN.md` before changing them. `src/lib/auth.ts` holds the login states (`useAuth().status`), `src/lib/access.ts` the roles, and the row-level security in `supabase/schema.sql` enforces the same rules: change both, and add a migration. `src/lib/collection.ts` is the editable-content store (posts and testimonials in `src/lib/stores.ts`; seed from `content.ts`, then Supabase rows); it saves one row at a time. Visitors read rows over plain HTTP; only members download the Supabase SDK. Without `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY` (see `.env.example`), `npm run dev` runs a local demo mode and production shows login as unavailable.
- Hooks: `useBrandAssets` (wordmark, symbol and solution logo variants for the current theme), `useSmoothScroll` (Lenis; `lockScroll`/`unlockScroll` for menus and modals), `useReveal` (IntersectionObserver for `[data-reveal]`), `useMediaQuery`. Theme: `src/lib/theme.ts` (`useTheme`, `setTheme`); dark has no attribute, light sets `<html data-theme="light">`, and the inline script in `index.html` applies the stored choice before the first paint. The background never changes while scrolling.
- i18n and settings: the gear in the nav (`components/SettingsMenu.tsx`, also inside the mobile menu) sets the theme, the language (English, Tiếng Việt, Français, 中文, 日本語; `lib/lang.ts`, which loads the dictionary on demand) and reduce motion (yes / no; `lib/motion.ts`, which sets `<html data-motion>`; all CSS and JS read that, never the media query directly). UI strings are translated with `useT()` from the English text as key; `src/data/i18n.ts` holds `[vi, fr, zh, ja]` per string and anything missing falls back to English. Page heads, section heads and labels translate automatically. Legal policies, research copy and blog posts stay English.

### Styling

- `src/index.css` — fonts, tokens (dark default + light + `.scope-dark`), reset, shared primitives (`.btn`, `.label`, `.tag`, `.status`, reveal). `src/App.css` — every layout and component, grouped by section.
- Components use semantic tokens only (`--bg`, `--surface`, `--text*`, `--border*`, `--accent`, `--signal`); never hard-code colours except the always-dark hero core and brand assets. No inline styles, CSS-in-JS or Tailwind. No italics, no border radius (everything is square).
- Gotcha: `backdrop-filter` on a parent makes it the containing block of fixed children; the nav uses a solid background instead.
- Every motion respects `prefers-reduced-motion`.

### TypeScript / linting

- Linter is **oxlint**. `react/rules-of-hooks` is `error`; avoid setState inside effects (derive during render instead).
- `tsconfig.app.json` enables `verbatimModuleSyntax`, `erasableSyntaxOnly`, `noUnusedLocals`, `noUnusedParameters`. Type-only imports use `import type`; no enums or parameter properties.

## Assets

Production assets live under `public/assets/` and are referenced with root-relative paths (`/assets/...`). Photos and logos are WebP, sized for twice their largest display size; convert new ones before adding them.

- `brand/odylytics-wordmark-dark.svg` — main logo in v2 (white text, for dark backgrounds), derived from `OdylyticsBrand/Horizontal Wordmark Logo Darkmode.svg` with the viewBox cropped to the artwork. Used in nav, hero and footer.
- `brand/odylytics-wordmark.svg` — light-background variant, kept for later use.
- `brand/odylytics-symbol.svg` / `brand/odylytics-symbol-dark.svg` — symbol (black / white fills), from `OdylyticsBrand/favicon.svg` (also `public/favicon.svg`). The dark variant is used for the hero note and team photo placeholders.
- `solutions/<name>.webp` — solution logos (`aquaguard`, `airguard`, `includio`, `roomie`, `hearwork`, `enablecode`, `innate`; Movago has none yet, so its name is set in type), centre-cropped and resized to 960px wide. `solutions/dark/<name>.webp` holds the dark-mode variants with identical names and framing (source: `DarkMode/`, same crop).
- `partners/<slug>.webp` — partner logos (`asu`, `rmit`, `sorbonne`, `uts`, `laval`, `dow`) from `partnerships/`: transparent padding trimmed, marks scaled to equal visual area and placed left-aligned on one 640×240 transparent canvas, so they look balanced in the 192×72 `.partner__logo` box. Reprocess new partner logos the same way.
- `team/<name>.webp` — core team photos (transparent background) from `New/`.
- `products/<slug>-demo.mp4` — looping demo reels (960×640, 30 fps, no sound) for the two flagship products (`aquaguard`, `enablecode`) shown in the home Product frames; `products/<slug>-cover.webp` are the posters. Wired through the `demo` field on `PRODUCT_GROUPS` in `src/data/site.ts`; under reduced motion or a data saver only the poster shows.
- Expected later: recognition issuer logos. Until then the UI renders bordered placeholder blocks at final sizes.

`public/og-image.jpg` (1200×630) is the social share thumbnail. It shows the dark hero. It is referenced by the Open Graph / Twitter tags in `index.html` using absolute `https://odylytics.com/` URLs. Re-capture it when the hero changes, and update those URLs if the domain changes.

`OdylyticsBrand/` holds the raw brand sources and the colour palette; don't reference it from code.

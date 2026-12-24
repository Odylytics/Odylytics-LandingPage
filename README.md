<div align="center">

<a href="https://odylytics.com"><img src="docs/images/banner.webp" alt="Odylytics. AI that works when it matters. The website of Odylytics: products, research, team and news" width="100%"></a>

<br>

[![Website](https://img.shields.io/badge/website-odylytics.com-AE0BFF)](https://odylytics.com)
[![React 19](https://img.shields.io/badge/React-19-FF8C00)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6)](https://www.typescriptlang.org)
[![Vite 8](https://img.shields.io/badge/Vite-8-646CFF)](https://vite.dev)
[![Hosted on Vercel](https://img.shields.io/badge/hosted%20on-Vercel-141318)](https://vercel.com)

[What is on it](#what-is-on-it) · [Products](#products) · [Speed](#speed) · [Quick start](#quick-start) · [Change the content](#change-the-content) · [Repository](#repository) · [Member login](docs/MEMBER_LOGIN.md)

</div>

Odylytics is an AI firm started by five students in Ho Chi Minh City. **This repository is its website: what we build, what we study, who we are and how we handle data.** It is one static React app. A database is only needed when the team wants to edit news from the browser.

<img src="docs/images/screens.webp" alt="The home page in the dark theme, in the light theme and on a phone" width="100%">

## What is on it

| Section | What you find there |
|---|---|
| [**Product**](https://odylytics.com/#/product/climate-tech) | Climate-tech, accessibility, fintech, and what is still in early development |
| [**Research**](https://odylytics.com/#/research) | Ongoing projects with the stage each has reached. Publications appear here once they exist |
| [**Team**](https://odylytics.com/#/team/co-founders) | The five co-founders, one page each with the same four sections, plus advisors, partners and the press kit |
| [**Blog**](https://odylytics.com/#/blog) | Prizes, press, milestones and product news |
| [**Legal**](https://odylytics.com/#/legal) | Fourteen policies on privacy, cookies, AI, security and accessibility |

Dark by default, with a light theme in the settings (the gear in the navigation bar). The interface comes in English, Vietnamese, French, Chinese and Japanese; policies and long articles stay in English. Motion can be reduced in the same place, and follows the device setting until you choose.

## Products

| | What it does | State |
|---|---|---|
| **AquaGuard** | Puts flood victims, rescue teams and coordinators on one live map | Pilot |
| **EnableCode** | Coding by head movement, for people with upper-limb disabilities | Prototype |
| **Includio** | Interview practice for autistic candidates | MVP |
| [**Innate**](https://innate.odylytics.com) | Tells the owner of a wallet from a stranger by how a PIN is typed | Prototype |
| [**Movago**](https://movago.odylytics.com) | Checks freight invoices line by line before they are paid | Prototype |
| **AirGuard**, **RooMie**, **HearWork** | In early development | Exploring |

## Speed

Nothing is downloaded before it is needed.

<img src="docs/images/loading.png" alt="What loads when. Straight away: page, styles, home page code and fonts. When wanted: the animated road, images, videos, other pages, translations and policies. Only with a yes: analytics after consent and the Supabase SDK for members" width="100%">

First visit, before and after the clean-up of December 2026. Both builds ran on the same machine with a new browser profile; "phone" is a simulated phone on slow 4G (1.6 Mbit/s, 150 ms delay, processor slowed four times).

| Page | Downloaded before | Downloaded after | First content before | First content after |
|---|---|---|---|---|
| Home, desktop | 3,498 KB | **589 KB** | 0.25 s | **0.07 s** |
| Home, phone | 3,498 KB | **602 KB** | 1.68 s | **0.88 s** |
| Blog, phone | 805 KB | **576 KB** | 1.46 s | **0.84 s** |
| Team profile, phone | 664 KB | **304 KB** | 1.40 s | **0.83 s** |

These are lab figures from a local server, not measurements of real visitors. The demo videos start to load when you scroll near them, so scrolling through the whole home page downloads more.

## Quick start

Node 20.19+ or 22.12+.

```bash
npm install
```

```bash
npm run dev
```

Before you push:

```bash
npm run lint && npm run build && npm run check:csp
```

There is no test suite. The three commands check the types, the code rules, the build and the security header that pins our one inline script.

## Change the content

Most changes are one edit in one file. The types in each file say what a field may hold.

| To change | Edit |
|---|---|
| A product, prize, partner, team member, post or FAQ | [`src/data/content.ts`](src/data/content.ts) |
| Navigation, home page copy, product pages, press kit, footer | [`src/data/site.ts`](src/data/site.ts) |
| A research project or publication | [`src/data/research.ts`](src/data/research.ts) |
| A policy | [`src/data/legal.ts`](src/data/legal.ts), [`src/data/legal.extra.ts`](src/data/legal.extra.ts) |
| A translation | [`src/data/i18n.ts`](src/data/i18n.ts). A text without a translation shows in English |
| Colours, type and spacing | [`src/index.css`](src/index.css), with the rules in [`DESIGN_GUIDELINES.md`](DESIGN_GUIDELINES.md) |

Images live in `public/assets/` as WebP. Browsers keep them for a day, so give a replaced image a new file name.

Only publish what we can show a source for: a figure, a prize or a partner needs a link, a certificate or a written yes.

## Repository

| Folder | Content |
|---|---|
| [`src/pages/`](src/pages) | One file per group of pages |
| [`src/components/`](src/components) | Shared parts, including the animated road on the home page |
| [`src/layout/`](src/layout) | Navigation, footer, consent banner, page transition, error and offline screens |
| [`src/data/`](src/data) | All content |
| [`src/lib/`](src/lib) | Theme, language, consent, login and editable content |
| [`supabase/`](supabase) | Tables and access rules for the member login |
| [`docs/`](docs) | How the member login works, the law behind the policies, and the images on this page |
| [`CLAUDE.md`](CLAUDE.md) | The architecture in detail, for people and for coding agents |

`OdylyticsBrand/`, `New/`, `DarkMode/`, `PartnerLogoMonochrome/`, `LogoPartnerOdylytics/` and `partnerships/` hold original artwork. The site does not load them.

## Privacy and security

- The contact form sends nothing to a server. It opens your own email app with the message filled in.
- Analytics load only after you accept them, and work without cookies.
- Fonts come from our own domain, so no font service sees the visit.
- Members sign in by invitation. The database, not the page, decides who may edit ([how it works](docs/MEMBER_LOGIN.md)).
- Found a security problem? Please follow the [disclosure policy](https://odylytics.com/#/legal/disclosure) and write to [odylytics@gmail.com](mailto:odylytics@gmail.com).

## Rights

This repository has no open-source licence: the code, texts, photos and the Odylytics logos belong to Odylytics. Partner names and logos belong to their owners. Libraries and fonts keep their own licences, including Archivo, which is under the [SIL Open Font License](src/fonts/ARCHIVO-LICENSE.txt).

## Team

**Odylytics:** Nguyễn Minh Quân (CEO), Trần Tuấn Nghĩa (CPO), Nguyễn Trường Sơn (CTO), Nguyễn Minh Quân (Marketing), Trương Nguyễn Bảo Khang (Engineering).

Parts of the code and texts were written with the help of Claude Code (Anthropic).

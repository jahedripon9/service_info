# Design Document — Reference: socialmediacaring.com

Source reviewed: `https://socialmediacaring.com` (title: *Social Media Care | Digital Marketing Agency in Bangladesh, Chattogram*).
This document captures the visual language, structure, and component patterns of that site so the same look and feel can be reproduced in this project.

---

## 1. Brand & Identity

- **Name:** Social Media Care (a.k.a. *Social Media Caring*, *SMC*)
- **Type:** Digital marketing agency + business software maker
- **Locale:** Chattogram, Bangladesh — bilingual **Bangla (bn) + English (en)**
- **Tagline:** "Customized Web & Mobile Solutions."
- **Positioning line:** Digital marketing agency in Chattogram for digital marketing and business software.
- **Contact:** WhatsApp / phone `+880 1761-870650`; email `hello@socialmediacaring.com`
- **Office:** E-09, SM Tower, New Monsurabad, Akbarsha, Chattogram
- **Socials:** facebook.com/Socialmediacaring, instagram.com/socialmediacaring

### Voice & tone
- Confident, plain-spoken, results-oriented.
- Bilingual by default: Bangla primary copy with English keywords for SEO/recall.
- Prices are not published; they are "agreed with each client over WhatsApp or a call."

---

## 2. Design Principles

1. **Dark, premium canvas.** Near-black surfaces with subtle gradient glows make content and CTAs pop.
2. **One accent pair.** A blue→red brand gradient is the single recurring accent; everything else is neutral steel/navy.
3. **Bangla-first typography.** A Bangla serif display face carries headlines; a Bangla sans carries body.
4. **Card-driven modularity.** Services, apps, and marketplace items are uniform rounded cards on a 12-col grid.
5. **Conversion always in reach.** WhatsApp is the primary CTA on nearly every surface.
6. **Calm motion.** Short, purposeful transitions (hover reveals, glow pulses); nothing gratuitous.

---

## 3. Color System

Canonical tokens (verbatim from the site's stylesheet):

### Core brand
| Token | Value | Use |
|---|---|---|
| `--mk-ink` | `#0a0e17` | App background (deepest) |
| `--mk-navy` | `#0f1522` | Section panels |
| `--mk-navy-2` | `#172033` | Elevated cards |
| `--mk-blue` | `#3557ff` | Primary brand blue |
| `--mk-blue-logo` | `#5170ff` | Logo / link blue |
| `--mk-sky` | `#a9b8ff` | Soft accent text |
| `--mk-red` | `#e3141f` | Brand red |
| `--mk-red-bright` | `#ff2b37` | Gradient red / highlights |
| `--mk-red-deep` | `#a80c15` | Red shadow tone |
| `--mk-wa` | `#22c55e` | WhatsApp green (CTA) |

### Neutrals & text
| Token | Value | Use |
|---|---|---|
| `--mk-steel-1` | `#f2f4f7` | Light surface |
| `--mk-steel-2` | `#dfe3ea` | Light border/fill |
| `--mk-steel-3` | `#b9c0cc` | Light muted |
| `--mk-steel-4` | `#8a93a3` | Mid muted |
| `--mk-steel-5` | `#5d6678` | Dark muted |
| `--mk-text` | `#eef1f6` | Primary text on dark |
| `--mk-muted` | `#a7afbe` | Secondary text on dark |
| `--mk-line` | `rgba(200,208,222,.14)` | Hairline dividers/borders |
| `--mk-light` | `#f4f5f7` | Light-mode bg |
| `--mk-light-2` | `#eaecf0` | Light-mode surface |
| `--mk-dark-text` | `#0d1220` | Text on light |
| `--mk-dark-muted` | `#4f5868` | Muted text on light |

### Also present
- Tailwind v4 palette vars (`--color-blue-*`, `--color-gray-*`, etc.) in `oklch()`.
- `--color-brand-blue: #5170ff`, `--color-brand-red: #ff1616`
- PWA/browser `theme-color: #3c6cf5`

### Gradients, shadows, geometry
| Token | Value |
|---|---|
| `--mk-grad` | `linear-gradient(90deg, var(--mk-blue) 0 64%, var(--mk-red-bright) 64% 100%)` |
| `--mk-grad-soft` | `rgba(255,255,255,.04)` |
| `--mk-silver` | `linear-gradient(135deg, #ffffff 0%, #d5dae6 30%, #8f98ab 55%, #e9ecf3 78%, #a7afbf 100%)` |
| `--mk-shadow` | `0 24px 50px -32px rgba(0,0,0,.8)` |
| `--mk-shadow-light` | `0 1px 0 rgba(13,18,32,.04), 0 16px 36px -28px rgba(13,18,32,.35)` |
| `--mk-radius` | `1.25rem` (20px) |

---

## 4. Typography

```
--mk-display: "Tiro Bangla", "Noto Serif Bengali", Georgia, serif;   /* headlines */
body: Anek Bangla, Inter, ui-sans-serif, system-ui, -apple-system,
      Segoe UI, Noto Sans Bengali, sans-serif;                        /* body/UI */
```

- **Google Fonts loaded:** `Anek Bangla` (400–800), `Tiro Bangla` (400 + italic), `Inter` (400–700).
- **Headlines:** display serif (Tiro Bangla) for Bangla titles, `font-weight: 700`, tight `letter-spacing: -.01em`, `line-height: 1.28`.
- **Body:** Anek Bangla/Inter, `line-height: 1.6`, base ~16–18px.
- **Kickers/eyebrows:** uppercase, `letter-spacing: .16em`, ~12px, brand-blue.
- All headings use `overflow-wrap: anywhere` (long Bangla strings wrap safely).

---

## 5. Layout & Grid

- Container: `max-width: 1200px`, centered, fluid inline padding.
- Narrow container: `max-width: 880px` for prose/legal.
- Responsive inline padding: `--mk-pad-x: clamp(1rem, 4.2vw, 2rem)`.
- Section vertical padding: `--mk-sheet: clamp(1.75rem, 4vw, 3.25rem)`.
- Card grid: 12-col; cards span 12 (mobile) → 6 (md) → 4 (lg).
- Hero padding: `clamp(6.5rem,12vw,9rem)` top, `clamp(3.5rem,7vw,6rem)` bottom.

### Background treatment
Hero/backgrounds layer multiple radial gradients over the ink base:
- soft steel glow top-right: `radial-gradient(70% 60% at 85% 10%, rgba(223,227,234,.09), transparent 70%)`
- blue glow top-left: `radial-gradient(50% 45% at 5% 0%, rgba(53,87,255,.16), transparent 70%)`
- base: `linear-gradient(180deg, #0c111c 0%, var(--mk-ink) 100%)`
- Decorative conic-gradient ring (blue/red/silver) masked into a thin circle, offset to the right edge.

---

## 6. Components

### Buttons / CTAs
- **Primary:** brand gradient (`--mk-grad`) fill, light text, `--mk-radius` corners.
- **WhatsApp:** solid `--mk-wa` green with the WhatsApp glyph; the dominant conversion CTA.
- **Secondary:** transparent with `--mk-line` border, text `--mk-text`.
- Focus/hover: subtle lift + shadow `--mk-shadow`.

### Service / portfolio card
- Rounded (`--mk-radius`), full-bleed image on top.
- Caption **overlay** anchored bottom with translucency + blur:
  `bg-white/70 dark:bg-black/40 backdrop-blur` — fades/slides in on hover
  (`translate-y-5 opacity-0` → `translate-y-0 opacity-100`, `duration-500`).
- Title in accent color (varies per card: red / green / brand-blue), short body line below.

### Gradient hairline divider
A signature motif: two mirror `linear-gradient` lines meeting center — used under titles:
```
.h-px.flex-1.bg-gradient-to-r.from-transparent.to-gray-300
.h-px.flex-1.bg-gradient-to-l.from-transparent.to-gray-300
```

### Section header
Centered stack: kicker → `h2` display title → divider → optional subtitle.

### Marketplace / app tile
Same card shell, used for ready-made software products (pharmacy, school, law firm, landlord, doctor, shipping line, somiti, etc.), each with its own icon/brand color.

### Header / nav
- Sticky top bar on ink background.
- Logo + primary nav (Services, Marketplace, About, Blog, Contact) + WhatsApp CTA.
- Language-aware labels (bn/en).

---

## 7. Page & Route Map

**Marketing**
- `/` Home — hero, services, marketplace teaser, pricing note, CTA
- `/services` + `/services/:slug`:
  - facebook-page-management, social-media-marketing, web-development,
    hacked-website-repair, seo, facebook-boosting-service,
    digital-marketing-agency-chattogram
- `/marketplace` — ready-made business software
- `/about`, `/contact`, `/blog`, `/blog/:slug`, `/chittagong`
- `/domain`, `/domain-check`

**Products / apps**
- `/medicine-library`, `/smc-pharmacy-access`
- `/bariowala` (`/bariwala`) incl. `login`, `:vipSlug`, legal
- `/flat-committee`, `/korbanir-hisab`, `/ay-bay-gustimari`
- `/law-firm-management`, `/school-management/*`
- `/doctor-management`, `/shipping-line-management`, `/somiti-management`
- `/app-demo/:appId`, `/app-login/:appId`

**Online services**
- `/online-seba`, `/online-seba/board`
- Government application help, mobile recharge, game top-up, gift cards,
  bill pay, CV/job applications — payment via bKash / Nagad / Rocket.

**Portals / admin (private)**
- `/client-*` (login, home, hub, portal, billing, access), `/onboarding`,
  `/dashboard/:tenantId`, `/sales-dashboard/:tenantId`
- `/admin`, `/master-admin/*`, `/master-login`, `/telemarketer*`

---

## 8. Interaction & Motion

- Hover reveal on cards: 500ms ease, translate + fade.
- Soft glow/pulse on the hero ring and accent elements.
- No layout-shifting animation; transitions limited to opacity/transform.
- Reduced motion respected via standard media query.

---

## 9. SEO, Meta & PWA

- `lang="bn"`, `viewport-fit=cover`, `strict-origin-when-cross-origin` referrer.
- Full Open Graph + Twitter `summary_large_image` (`og-image.png` 1200×630).
- JSON-LD `@graph`: Organization + LocalBusiness + ProfessionalService + WebSite,
  with `areaServed` (Chattogram, Dhaka, Bangladesh) and `knowsAbout` skills.
- Meta Pixel + GA; SPA page views sent with clean URLs; `/client-*` routes revoke consent (privacy).
- PWA: manifest, `mobile-web-app-capable`, apple-touch-icon, per-app themes
  (e.g. briwala swaps manifest/icon), Add-to-Home-Screen redirects to login.
- Invite links `/client-access#invite=<id>.<code>` read into memory/sessionStorage then stripped from URL.

---

## 10. Applying This Design (checklist)

- [ ] Load fonts: Anek Bangla, Tiro Bangla, Inter.
- [ ] Define `--mk-*` tokens at `:root` / theme scope.
- [ ] Dark ink base + layered radial glows on hero/sections.
- [ ] 1200px container with fluid padding; 12-col card grid.
- [ ] Reusable rounded card with hover caption overlay.
- [ ] Gradient hairline divider under section titles.
- [ ] Brand-gradient primary button + WhatsApp green CTA.
- [ ] Bilingual copy (Bangla primary, English keywords).
- [ ] Responsive + reduced-motion + a11y (contrast, focus states).
- [ ] Meta/OG tags and JSON-LD for discoverability.

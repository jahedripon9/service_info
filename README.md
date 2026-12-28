# মাষ্টার ফটোস্ট্যাট এন্ড কম্পিউটার — Master Photostate & Computer

A Bangla-first, single-page marketing website for an online service center based in Sylhet, Bangladesh. The repository contains both the original static website and its completed React/Vite frontend migration.

---

## 1. Project Overview

This repository holds two versions of the same website:

- **Original website** — a single-file HTML/CSS/Vanilla JavaScript site at the repository root, preserved as the original reference.
- **React frontend** — a React + Vite application inside `app/`, migrated from the original site and now the primary development target.

The React application is frontend-only: it renders a static marketing page and does not include a backend, database, or API layer.

---

## 2. Original Website

The original website remains at the repository root:

- `index.html` — the complete single-file site (markup, inline CSS, vanilla JavaScript).
- `img/` — original service images referenced by the site.
- `design.md` — original design specification and reference notes.

These files are preserved untouched as the reference version. The original site was previously hosted at `https://info-master-beta.vercel.app/`; that address refers to the **legacy/original** website only and is **not** the deployment URL of the new React frontend.

The original site can still be opened directly in a browser:

```bash
open index.html
```

---

## 3. React Frontend

The migrated frontend lives in `app/` and is built with:

- **React** — component-based UI.
- **Vite** — development server and production bundler.
- **JavaScript (ES6+)** — no TypeScript.
- **CSS** — hand-written custom properties and component styles.
- **Frontend-only architecture** — no server-side code or data layer.

Entry points:

- `app/index.html` — HTML shell with metadata (Open Graph, Twitter cards, JSON-LD `LocalBusiness`).
- `app/src/main.jsx` — mounts the React application.
- `app/src/App.jsx` — composes all page sections in order.

---

## 4. Technology Stack

| Area | Technology |
|---|---|
| UI library | React 19 (`react`, `react-dom`) |
| Build tool | Vite 6 (`vite`, `@vitejs/plugin-react`) |
| Language | JavaScript (ES6+), JSX |
| Styling | Hand-written CSS (custom `--mk-*` design tokens) |
| Fonts | Google Fonts — Anek Bangla, Tiro Bangla, Inter |
| Icons | Inline SVG sprite (`<symbol>` definitions) |
| SEO | Meta tags, Open Graph, Twitter cards, JSON-LD |
| Runtime | Node.js (verified with v22.20.0) |

No UI framework, animation library, or backend dependency is used.

---

## 5. Project Features

The React frontend implements the following verified features:

- **Responsive Header and Navigation** — sticky header with a mobile menu toggle.
- **Hero Section** — headline with a double hand-drawn underline and an animated orbit SVG.
- **Three Animated Shimmer Stat Cards** — animated border shimmer in the hero.
- **12 Bento Service Cards** — the original services presented in a card grid.
- **Two-Column Animated Service Showcase** — two continuously moving columns of service cards, reversed in direction, slowing on hover and static under reduced motion.
- **Why Us Section** — value propositions and calls to action.
- **Streaming Text FAQ Accordion** — expandable question/answer list.
- **Dhaka Digital Clock** — live `Asia/Dhaka` time in the hero (24-hour `HH:MM:SS`, BST · UTC+6).
- **Contact Section** — address, phone, WhatsApp, and opening hours.
- **Footer and Floating Contact Actions** — call and WhatsApp quick actions.

All text content and business information come from the original website.

---

## 6. Project Structure

```
service_info/
├── index.html                 # Original single-file website (reference)
├── img/                       # Original website images
├── design.md                  # Original design specification
├── README.md                  # This document
├── .gitignore                 # Repository-wide ignore rules
└── app/                       # React + Vite frontend
    ├── index.html             # React app HTML shell + SEO metadata
    ├── package.json
    ├── package-lock.json
    ├── vite.config.js
    ├── .gitignore
    ├── public/                # Static assets copied as-is
    │   ├── favicon.ico
    │   ├── favicon-32x32.png
    │   ├── apple-touch-icon.png
    │   └── img/               # Service image assets
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── components/
        │   ├── Contact.jsx
        │   ├── DhakaClock.jsx
        │   ├── Faq.jsx
        │   ├── FloatingActionButton.jsx
        │   ├── Footer.jsx
        │   ├── Header.jsx
        │   ├── Hero.jsx
        │   ├── ServiceQuoteColumns.jsx
        │   ├── Services.jsx
        │   ├── Sprite.jsx
        │   ├── StreamingTextAccordion.jsx
        │   └── WhyUs.jsx
        ├── data/
        │   ├── serviceFaq.js
        │   └── services.js
        └── styles/
            ├── global.css
            └── streaming-accordion.css
```

---

## 7. Prerequisites

- **Node.js** and **npm** installed locally.
- Verified working environment: **Node.js v22.20.0** and **npm 10.9.3**.
- No global packages are required.

Dependencies are declared in `app/package.json` (`vite ^6.0.0`, `react ^19.0.0`, `react-dom ^19.0.0`, `@vitejs/plugin-react ^4.3.4`). The exact resolved versions are locked in `app/package-lock.json`.

---

## 8. Installation

From the repository root:

```bash
cd app
npm install
```

---

## 9. Development

Start the Vite development server:

```bash
cd app
npm run dev
```

Vite prints the local URL (by default `http://localhost:5173`).

---

## 10. Production Build

Create an optimized production build:

```bash
cd app
npm run build
```

The output is written to `app/dist/`. This directory is generated and is ignored by Git.

---

## 11. Production Preview

Serve the production build locally:

```bash
cd app
npm run preview
```

Vite serves `app/dist/` on a local preview port (by default `http://localhost:4173`).

---

## 12. Deployment Preparation

The application is a static frontend: `npm run build` produces static HTML, CSS, and JavaScript assets in `app/dist/` that can be hosted on any compatible static hosting platform (for example, a static site host or CDN).

- Set the publish directory to `app/dist`.
- Build command: `npm run build` with working directory `app`.
- The canonical URL in `app/index.html` is currently a relative placeholder (`./index.html`) and should be confirmed before a production launch.

**No deployment has been performed as part of repository preparation.** The legacy URL mentioned in Section 2 belongs to the original website only.

---

## 13. Future Development

The current project is intentionally frontend-only. A backend (for example, form submission handling, service requests, or an admin content source) is a possible future extension and is **not** part of the existing implementation.

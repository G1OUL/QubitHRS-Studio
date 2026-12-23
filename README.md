# QUBITHRS Technology Solutions

> **Web · Software · AI · Cloud · Cybersecurity**  
> Static multi-page engineering studio website with a hardened Node.js development/API server (`server.js`), structured JSON-LD SEO, interactive 7-project portfolio modals, automated smoke tests, and a Remotion walkthrough video generator.

---

## Table of Contents

1. [Core Engineering Divisions](#core-engineering-divisions)
2. [Project Structure](#project-structure)
3. [Portfolio Showcase](#portfolio-showcase)
4. [Local Development](#local-development)
5. [Environment Variables & API](#environment-variables--api)
6. [Testing & Quality Checks](#testing--quality-checks)
7. [SEO & Structured Data](#seo--structured-data)
8. [Site Demo Video (Remotion)](#site-demo-video-remotion)
9. [Production Deployment](#production-deployment)

---

## Core Engineering Divisions

Each division has a service link on `index.html` and a dedicated landing page:

| Division | Dedicated Page | Focus Areas |
| --- | --- | --- |
| **01 · Data Analytics & BI** | [`data-analytics.html`](data-analytics.html) | Executive BI dashboards, automated ETL pipelines, cloud data warehouses |
| **02 · AI & Intelligent Automation** | [`ai-automation.html`](ai-automation.html) | Autonomous AI agents, LLM orchestration, RAG pipelines, workflow automation |
| **03 · Software & Custom Web** | [`software-web.html`](software-web.html) | Custom web apps, SaaS platforms, ERP/CRM portals, React/Next.js/Node.js |
| **04 · Cloud & DevOps Engineering** | [`cloud-devops.html`](cloud-devops.html) | AWS/GCP infrastructure, Terraform IaC, Docker/Kubernetes, zero-downtime CI/CD |
| **05 · Cybersecurity & Defense** | [`cybersecurity-defense.html`](cybersecurity-defense.html) | OWASP Top 10 hardening, penetration testing, WAF, zero-trust IAM |

---

## Project Structure

```text
├── index.html                    # Company homepage, service directory and featured projects
├── data-analytics.html           # Division 01 dedicated page
├── ai-automation.html            # Division 02 dedicated page
├── software-web.html             # Division 03 dedicated page
├── cloud-devops.html             # Division 04 dedicated page
├── cybersecurity-defense.html    # Division 05 dedicated page
├── service-detail.html           # Dynamic division specification viewer (?id=...)
├── portfolio.html                # Filterable 7-project showcase + case-study modal
├── industries.html               # Industry solutions & technical capabilities
├── about.html                    # Studio overview, mission, vision & collaboration model
├── contact.html                  # Project inquiry form, SLA, FAQ & discovery steps
├── privacy.html                  # Privacy policy & 24-month retention disclosure
├── terms.html                    # Terms & IP transfer conditions
├── styles/
│   ├── main.css                  # Design tokens, typography, focus/selection & reduced-motion
│   ├── components.css            # Shared page components, forms and dialogs
│   ├── service-clean.css         # Division specification layout styles
│   └── responsive.css            # Tablet & mobile breakpoints
├── scripts/
│   ├── data.js                   # Centralized services, industries, 7 projects & FAQs
│   ├── main.js                   # Mobile navigation, filters and scroll animations
│   ├── modal.js                  # Sanitized case-study modal renderer (esc / safeHref)
│   ├── contact.js                # Form validation, /api/contact POST & mailto: fallback
│   ├── service-detail-clean.js   # Division detail page renderer
│   ├── parallax-bg.js            # Background parallax helper
│   └── tilt.js                   # Card tilt interaction
├── assets/
│   ├── images/                   # Brand logos and project thumbnails
│   └── videos/                   # On-demand studio and service footage
├── video/                        # Remotion walkthrough video generator (1080p MP4)
├── tests/
│   └── smoke.test.cjs            # Syntax, CSS balance, asset/SEO, and live API tests
├── server.js                     # Hardened Node.js static + contact API server
├── sitemap.xml                   # XML sitemap (13 public URLs)
├── robots.txt                    # Search crawler directives
└── .github/workflows/deploy.yml  # CI test gate + static dist/ GitHub Pages deploy
```

---

## Portfolio Showcase

`scripts/data.js` and `portfolio.html` showcase seven engineering projects and prototypes with category filtering (`All Projects`, `AI & Automation`, `Web & Platforms`, `Embedded & IoT`) and interactive case-study modals:

1. **Guardian Angel** — Intelligent Personal Safety Ecosystem (`React 19`, `Vite 7`, `Capacitor`, IoT wearable roadmap)
2. **RUVI** — Personal Intelligence & Action Platform (`n8n`, `FastAPI`, `PostgreSQL`, `OpenRouter`)
3. **Qubit** — Digital Engineering Agency Platform (`HTML5`, `CSS3`, `JavaScript`, `Node.js`, [`Rush1618/Qubit`](https://github.com/Rush1618/Qubit))
4. **Argus Vision** — ESP32-S3 TinyML Visual Defect Detection (`ESP32-S3`, `ESP32-CAM`, `TinyML`)
5. **Exam Engine** — Structured Assessment & Testing Platform (`JavaScript`, `Node.js`)
6. **Personal Event Tracker** — Milestone & Schedule Organizer (`JavaScript`, `Web Storage API`)
7. **Prompt Pirates** — Structured AI Prompt Engineering Toolkit (`JavaScript`, `LLM Prompt Ops`)

---

## Local Development

**Prerequisites:** Node.js `>= 18` (no third-party npm packages are required to run the main site or smoke tests).

```bash
node server.js
```

Open `http://localhost:3000` in your browser.

---

## Environment Variables & API

`server.js` serves static files (with HTTP `206` byte-range support including `bytes=start-end`, `bytes=start-`, and suffix `bytes=-N` ranges) and exposes two API endpoints:

- `GET /api/health` — returns server health status
- `POST /api/contact` — validates, rate-limits (`8 req/min/IP`), persists inquiries to `inquiries.jsonl`, prunes records older than 24 months, and optionally forwards to `LEAD_WEBHOOK_URL`

| Variable | Default | Description |
| --- | --- | --- |
| `PORT` | `3000` | HTTP listen port |
| `QUBITHRS_DATA_DIR` | `./data` | Directory where `inquiries.jsonl` is stored |
| `TRUST_PROXY` | `false` | Set `true` behind a trusted reverse proxy to read `X-Forwarded-For` |
| `ALLOWED_ORIGINS` | `qubithrs.com`, `github.io`, `localhost` | Comma-separated CORS allowlist for `/api/*` |
| `LEAD_WEBHOOK_URL` | unset | Optional webhook URL notified via `POST` JSON on new inquiries |
| `window.QUBITHRS_CONTACT_ENDPOINT` | `/api/contact` | A custom endpoint bypasses FormSubmit. With the default endpoint, static 404/405 responses use FormSubmit and successful API saves also request an email notification. If delivery fails, visitors can choose to send an email manually. |

---

## Testing & Quality Checks

Run the isolated smoke test suite:

```bash
node tests/smoke.test.cjs
```

The suite verifies:
- JavaScript syntax (`node -c`) across all 8 scripts
- CSS brace balance (`0`) across all 4 stylesheets
- Presence of `<link rel="canonical">`, `noopener` external links, local assets, `sitemap.xml`, `robots.txt`, and `data.js` image paths across all 13 HTML pages
- Live isolated server behavior on an ephemeral port with a temporary `QUBITHRS_DATA_DIR`: security headers, CORS `OPTIONS` preflight, `413` oversized payload, `429` rate limiting, `400` validation, `201` lead persistence, `206` byte-range requests, and `403`/`404` path protection

---

## SEO & Structured Data

- **Canonical URLs & Social Metadata:** Every public page includes a self-referencing canonical tag, OpenGraph metadata with absolute `og:image` URLs, and Twitter/X `summary_large_image` cards.
- **JSON-LD Schemas:**
  - `index.html`: `@graph` with `Organization`, `WebSite`, `ProfessionalService`, and `OfferCatalog`
  - Division pages: `Service` + `BreadcrumbList`
  - `portfolio.html` & `industries.html`: `CollectionPage` + `BreadcrumbList`
  - `contact.html`: `ContactPage` + `FAQPage` + `BreadcrumbList`
  - `about.html`: `AboutPage` + `BreadcrumbList`
- **Crawl Files:** [`sitemap.xml`](sitemap.xml) and [`robots.txt`](robots.txt) are kept in sync with all 13 public pages.

---

## Site Demo Video (Remotion)

The [`video/`](video/) directory contains a Remotion walkthrough project for generating a 1080p MP4 product demo of the live site:

```bash
cd video
npm install
npm run capture   # Starts ../server.js and screenshots key pages into public/screens/
npm run render    # Renders out/qubithrs-demo.mp4 (1920x1080 @ 30fps)
```

You can also preview interactively in Remotion Studio with `npm run dev` inside `video/`.

---

## Production Deployment

GitHub Actions ([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)):
1. Runs `node tests/smoke.test.cjs` as a required CI gate.
2. Assembles only production static files (`*.html`, `styles/`, `scripts/`, `assets/`, `sitemap.xml`, `robots.txt`, `favicon.*`) into `dist/` (excluding `server.js`, `tests/`, `data/`, and `video/`).
3. Deploys `dist/` to GitHub Pages.

## Company redesign

The homepage uses a sticky, scroll-responsive background with a looping excerpt from division-02-saas-cloud.mp4. Reduced motion shows a still image. The palette is black, white and deep cobalt blue.

The QubitHRS wordmark uses the custom mark in `assets/images/q-orbit.svg`. The original QH artwork remains in the images directory. The service tabs in `index.html` link directly to the service pages without JavaScript. With scripts enabled, visitors can switch services with the arrow keys or open an existing division URL. The hero canvas in `scripts/motion.js` follows the glass artwork, pauses offscreen and respects reduced motion. The extra navigation and motion styles are in `styles/motion.css`.

The site runs directly with `npm start` and works as a static export without a frontend build. The shared navigation and footer are embedded in each HTML page. The shared layout, local Manrope font and Tabler icon references live in `styles/studio.css` and `styles/icons.css`. License files are included with the assets. Homepage case studies read from the existing project records. The hero illustration is an original generated image. Video posters are frames from the existing footage.

Run `npm test` for server and asset checks. To run the additional Chrome tests, install Playwright locally with `npm install --no-save --package-lock=false playwright` and run `node tests/visitor-flows.cjs`. The browser suite mocks contact responses. It does not verify real mail delivery.

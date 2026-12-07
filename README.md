# Build Our Site India

> High-converting websites, bespoke web applications, and AI & automation solutions built for growing Indian businesses.

---

## 🚀 Overview

Build Our Site India is an agency website and digital platform delivering high-performance web development, custom software, and AI solutions tailored specifically to the Indian market.

- **Stack:** Next.js 14 (App Router), React 18, SCSS, Swiper.js, Web3Forms
- **Design & Layout:** Clean responsive design with dedicated Indian business imagery and regional localization
- **Data Architecture:** Data-driven content architecture where services, pricing, portfolio items, and metadata are managed in centralized config files under `data/`

---

## 📁 Repository Structure

```
BuildOurSite-India/
├── app/                  # Next.js 14 App Router (pages, layouts, API routes)
│   ├── about/            # About page
│   ├── contact/          # Contact page with lead generation form
│   ├── industries/       # Industry-specific solution pages
│   ├── pricing/          # Transparent pricing ladders & add-ons
│   ├── services/         # Service catalog & [slug] service detail pages
│   ├── solutions/        # Strategic solutions overview
│   ├── work/             # Case studies & portfolio showcase
│   ├── layout.js         # Root layout with SEO metadata & JSON-LD
│   └── page.js           # Homepage
├── brand/                # Brand identity assets (logos, favicons, social cards)
├── components/           # Reusable React components
│   ├── elements/         # UI elements (buttons, forms, accordions, pricing tables)
│   ├── layout/           # Header, Footer, Sidebar, Navigation
│   └── slider/           # Swiper carousel components
├── data/                 # Central data layer (single source of truth)
│   ├── content.js        # Global copy & FAQs
│   ├── industries.js     # Industry vertical definitions
│   ├── portfolio.js      # Portfolio projects & case studies
│   ├── pricing.js        # Commercial pricing & service tiers
│   ├── services.js       # Service catalog data
│   └── site.js           # Agency config (contacts, URLs, metadata)
├── docs/                 # Project documentation & planning
│   ├── BUILD-PLAN.md     # Architecture roadmap & principles
│   ├── SEO-SPRINT-PLAN.md# SEO strategy & metadata sprint plan
│   ├── PORTFOLIO-PLAN.md # Case study plans & layout specs
│   ├── IMAGE-PROMPTS.md  # Higgsfield AI visual generation prompts
│   └── IMAGE-SHORTLIST.md# Selected visual asset assignments
├── public/               # Static assets served by Next.js
│   ├── assets/           # CSS, SCSS, vendor libraries, web fonts, images
│   └── site.webmanifest  # Progressive web app manifest
├── scripts/              # Automation & asset management scripts
│   ├── build-brand.py    # Generates brand assets, favicons & icons
│   ├── import-images.py  # Image processing & WebP optimization pipeline
│   └── download-images.sh# Asset retrieval helper
├── util/                 # Utility helpers
├── .env.example          # Template for environment variables
├── jsconfig.json         # Path alias definitions (@/* -> ./*)
├── next.config.js        # Next.js build configuration
└── package.json          # Dependencies & npm scripts
```

---

## 🛠️ Getting Started

### 1. Prerequisites
- **Node.js**: v18.17.0 or higher
- **npm**: v9.0.0 or higher (or pnpm / yarn)
- **Python 3**: (Optional, for running brand/image processing scripts)

### 2. Environment Setup
Copy `.env.example` to create your local `.env`:
```bash
cp .env.example .env
```
Fill in the necessary values (Web3Forms API key, contact emails, etc.). Note: `.env` is ignored by Git to protect secrets.

### 3. Install Dependencies
```bash
npm install
```

### 4. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

---

## 📦 Available Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Starts local Next.js development server at `http://localhost:3000` |
| `npm run build` | Compiles production-optimized build |
| `npm run start` | Starts production server |
| `npm run lint` | Runs Next.js ESLint checks |
| `npm run sass` | Watches and compiles SCSS stylesheets (`public/assets/scss`) |

---

## 🎨 Asset & Brand Scripts

- **Rebuild Brand Assets:**
  ```bash
  python3 scripts/build-brand.py
  ```
- **Process & Optimize Images:**
  ```bash
  python3 scripts/import-images.py [directory]
  ```

---

## 🚢 Production Deployment

The project is structured according to industry standards for immediate deployment on platforms such as **Vercel**, **Netlify**, or containerized Docker environments:
- **Framework Preset:** Next.js
- **Root Directory:** `./`
- **Build Command:** `npm run build`
- **Output Directory:** `.next`


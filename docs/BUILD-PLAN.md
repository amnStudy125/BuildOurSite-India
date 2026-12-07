# Build Our Site India — Phased Build Plan

**Positioning:** Websites → Software → AI → Automation → Growth
**Stack:** Next.js 14 (App Router, JS), SCSS/CSS from template, no CMS in v1.
**Approach:** Built directly at repo root. Demo pages removed, template components and styling retained.

---

## Guiding rules

1. **Content lives in data files, not JSX.** All copy, prices, features, FAQs, industries and SEO metadata live in `data/`. Pages map over data. Adding a new service or industry page = adding an object, not writing a page.
2. **One price source.** `data/pricing.js` feeds the pricing page, service pages, add-ons table and the commercial ladder. A price is edited once.
3. **Every price shows "Starting from"** plus the scope disclaimer and third-party-cost note. Enforced by a shared `<PriceNote />` component, not by remembering.
4. **No claim we can't deliver.** No "rank #1 in ChatGPT", no "100% secure". AI Search is sold as *AI Search Readiness*.
5. **Image naming is fixed** by the naming system in the brief. Placeholders are created with the correct final filenames so real images drop in with zero code changes.
6. **Template fidelity.** Fonts (Chivo + Noto Sans), spacing classes, button styles, section rhythm all stay as Agon. We change content and colour accents only.

---

## Phase 0 — Foundations (no visible pages yet)

**Goal:** a clean, India-branded shell that everything else plugs into.

| # | Task | Output |
|---|------|--------|
| 0.1 | Delete Agon demo routes (`index-2..8`, `page-about-1..3`, `page-career*`, `page-signup`, `page-login`, `page-reset`, `shop*`, `page-shop-grid*`, duplicated service/pricing/faq variants) | Lean `app/` tree |
| 0.2 | `data/site.js` — brand, tagline, phone, WhatsApp number, email, address, social, base URL | Single config |
| 0.3 | Root `layout.js` — India metadata, title template, OG defaults, `metadataBase`, favicon, JSON-LD Organization + LocalBusiness | SEO base |
| 0.4 | Rewrite `Header.js` nav → Services / Solutions / Industries / Work / Pricing / Resources / About + "Get a Quote" CTA. Services mega-menu with 12 items | Real nav |
| 0.5 | Rewrite `Sidebar.js` (mobile menu) to mirror the new nav | Mobile nav |
| 0.6 | Rewrite `Footer.js` → 4 columns (Services / Solutions / Company / Legal) + brand line | Footer |
| 0.7 | Shared components: `PriceNote`, `CTABand`, `SectionHeading`, `WhatsAppButton`, `Breadcrumbs`, `FaqAccordion`, `PageHero` | Reusable kit |
| 0.8 | Placeholder `.webp` images at final filenames, correct aspect ratios | No broken images |

**Done when:** `npm run build` passes, nav routes resolve or 404 intentionally, no Agon demo content remains in header/footer.

---

## Phase 1 — Launch pages (the sellable site)

**Goal:** a site that can take a real enquiry. Ships first.

| Order | Page | URL | Notes |
|-------|------|-----|-------|
| 1 | Home | `/` | Hero "Build Digital. Build Better." → trust cards (6) → services grid → solutions strip → commercial ladder → industries teaser → process teaser → FAQ teaser → final CTA "Have an Idea? Let's Build It." |
| 2 | Services overview | `/services` | Grid of all 12 services from `data/services.js`, each with starting price |
| 3 | Pricing | `/pricing` | 4 tiers (Launch 19,999 / Growth 39,999 / Business 69,999 / Custom 99,999+) + Add-ons table + third-party costs note |
| 4 | Contact | `/contact` | Form + `/api/contact` route (Resend), WhatsApp deep link, project-type select, budget select |
| 5 | Website Development | `/services/website-development` | 3 website tiers |
| 6 | E-commerce | `/services/ecommerce` | 3 store packages |
| 7 | Custom Software | `/services/custom-software` | |
| 8 | AI Solutions | `/services/ai` | 7 AI solution blocks + 3 packages — flagship page |
| 9 | AI Automation | `/services/ai-automation` | Workflow diagrams |
| 10 | SEO | `/services/seo` | Technical / Local / Content + 3 plans |
| 11 | Industries hub | `/industries` | 18 industry cards, links live in Phase 2 |
| 12 | Solutions | `/solutions` | 6 outcome-led blocks |
| 13 | About | `/about` | Values, positioning |
| 14 | Work | `/work` | Case study grid — honest empty/starter state if no clients yet |
| 15 | FAQ | `/faq` | 7 questions + FAQPage schema |

**Also in Phase 1:** `sitemap.js`, `robots.js`, per-page `generateMetadata`, Service schema on each service page, Breadcrumb schema.

**Done when:** all 15 routes render, form delivers an email, Lighthouse mobile ≥ 90 performance, no console errors.

---

## Phase 2 — SEO expansion

**Goal:** turn 15 pages into ~60 and start ranking.

| # | Work | Detail |
|---|------|--------|
| 2.1 | Remaining service pages | Landing Pages, Web Applications, WhatsApp, AI Search, UI/UX, Mobile Apps, Integrations, Cloud, Maintenance |
| 2.2 | Industry pages ×18 | Templated route `/industries/[slug]` driven by `data/industries.js`. Each: problems → what we build → features → example workflow → pricing entry → FAQ → CTA |
| 2.3 | Blog engine | `/blog` + `/blog/[slug]`, MDX or JSON, category filter, Article schema |
| 2.4 | First 12 posts | Website cost in India, choosing a developer, local SEO, GBP, AI for small business, AI chatbot, custom software vs SaaS, Razorpay vs Stripe, e-commerce SEO, website vs Instagram, technical SEO, AI automation |
| 2.5 | Case studies | `/work/[slug]` — Challenge / Solution / Technology / Result / Screenshots |
| 2.6 | Supporting pages | `/process`, `/technology`, `/security`, `/privacy-policy`, `/terms`, `/refund-policy` |
| 2.7 | Internal linking pass | Every service page links to 3 industries + 2 solutions + 2 blog posts |

**Done when:** sitemap has 60+ URLs, all indexed in Search Console, zero orphan pages.

---

## Phase 3 — Authority & conversion

| # | Work |
|---|------|
| 3.1 | Location pages (Delhi, Mumbai, Bengaluru, Hyderabad, Pune, Chennai, Ahmedabad, Jaipur…) — only with genuinely local content |
| 3.2 | Website cost calculator (interactive, captures lead) |
| 3.3 | AI readiness assessment (short quiz → emailed report) |
| 3.4 | Resources hub: guides, checklists, downloadable PDFs behind email |
| 3.5 | Testimonials + review schema once real clients exist |
| 3.6 | AI Search readiness pass: entity clarity, FAQ blocks, machine-readable service/pricing data on every page |

---

## Phase 4 — Operations

| # | Work |
|---|------|
| 4.1 | Analytics: GA4 + Search Console + conversion events on every CTA and form |
| 4.2 | Lead pipeline: form → email + Google Sheet/CRM + WhatsApp notification |
| 4.3 | Performance budget + Core Web Vitals monitoring |
| 4.4 | Accessibility pass (WCAG 2.1 AA) |
| 4.5 | Content refresh cadence: 4 posts/month, quarterly price review |

---

## Directory shape

```
BuildOurSite-India/
├─ app/
│  ├─ layout.js               # India metadata + fonts + JSON-LD
│  ├─ page.js                 # Home
│  ├─ services/
│  │  ├─ page.js
│  │  └─ [slug]/page.js       # all service detail pages, data-driven
│  ├─ industries/
│  │  ├─ page.js
│  │  └─ [slug]/page.js
│  ├─ solutions/page.js
│  ├─ pricing/page.js
│  ├─ work/page.js
│  ├─ about/page.js
│  ├─ contact/page.js
│  ├─ faq/page.js
│  ├─ api/contact/route.js
│  ├─ sitemap.js
│  └─ robots.js
├─ components/
│  ├─ layout/                 # Header, Footer, Sidebar, Layout
│  ├─ elements/               # Agon originals + our shared kit
│  └─ sections/               # Hero, TrustCards, ServiceGrid, Ladder, CTABand…
├─ data/
│  ├─ site.js  services.js  pricing.js  industries.js
│  ├─ solutions.js  faq.js  process.js  technology.js  addons.js
└─ public/assets/imgs/bos/    # our images, brief's naming system
```

---

## Sequencing rationale

Data layer before pages, because 12 service pages and 18 industry pages written by hand is 30 chances to get a price wrong. Home before service detail, because the homepage is what proves the positioning works before we multiply it. Contact form early, because a site that can't take an enquiry earns nothing regardless of how many pages it has. Industry pages in Phase 2 rather than Phase 1, because they are an SEO play and SEO takes months — but they need the service pages they link into to exist first.

---

## Open items to resolve before Phase 1 ships

- Real phone number, WhatsApp number, business email, registered address
- GSTIN and legal entity name for footer/terms
- Whether Work page launches with real projects or an honest "currently onboarding" state
- Resend API key + verified sending domain
- Logo files (currently using Agon placeholder marks)

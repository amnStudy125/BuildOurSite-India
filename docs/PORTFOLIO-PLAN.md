# Portfolio System — Build Our Site India

Modelled on the buildfirstsite.com `/work/` system, re-pointed at the Indian market.

---

## How the BuildFirstSite portfolio actually works

Worth writing down, because the mechanics are the clever part.

**Screenshots are automatic.** Cards don't use uploaded images. They call WordPress mShots:

```
https://s0.wp.com/mshots/v1/<url-encoded-site-url>?w=1200
```

Point it at any live URL and it renders a current screenshot. No image pipeline, no stale mockups, and the portfolio updates itself when a site changes. We reuse this exactly.

**Index page structure** (`/work/`)

Eyebrow → H1 "Creative Projects" → intro line → category filter chips → card grid → closing CTA.

Each card: screenshot, optional "Concept build" badge, title, category label, `LIVE` button to the real URL, and `Read the case study →`.

**Case study structure** (`/work/[slug]/`)

Category + location chip → H1 → tagline → Visit Live / Back to Portfolio → The Challenge → The Marketing Angle → Project Details sidebar (timeline, services delivered, tech stack) → Our Approach (numbered steps) → Final Outcome quote → "Want a site like this?" CTA → Explore More Projects.

**The honesty mechanic.** Real client work carries no badge. Speculative work is badged **Concept build** and links to a Vercel deployment. Nobody is misled, and the demos still do the selling job. We keep this discipline — it's the thing that makes the page credible rather than decorative.

---

## What we're doing differently for India

The AUS portfolio leads with real clients because they exist there. For the India launch we're going **concept builds only**, every card badged. That's an honest starting position and it lets us design the roster around the Indian categories we actually want to sell into, rather than whatever clients happened to arrive first.

Consequence to be aware of: a portfolio of pure concept work is weaker social proof than real logos. The mitigation is that concept builds can be *better* than typical client work — we control the scope, so each demo can show off the exact capability we're selling (WhatsApp ordering, AI qualification, appointment automation). We should replace them with real Indian clients as soon as we have them, and the data layer is built so that's a one-line change per project.

---

## Concept build roster

Ordered by priority. Marked demos are the two you selected to build first.

| # | Project | Category | Sells | Priority |
|---|---------|----------|-------|----------|
| 1 | **Tandoor & Co.** — restaurant / cloud kitchen | Hospitality | Menu, online ordering, table booking, WhatsApp order flow | **Build first** |
| 2 | **Sanjeevani Diagnostics** — pathology lab | Healthcare | Test catalogue, home collection booking, report download, WhatsApp reminders | **Build first** |
| 3 | Prithvi Estates — builder / real estate | Real Estate | Project listings, floor plans, site-visit booking, AI lead qualification | Phase B |
| 4 | Vidya Path Classes — coaching institute | Education | Course pages, admissions funnel, student portal | Phase B |
| 5 | Kalaa Handloom — D2C store | E-Commerce | Catalogue, Razorpay, COD, inventory, product schema | Phase B |
| 6 | ShopSetu — retail ops dashboard | SaaS / Software | Inventory, billing, reporting, role-based access | Phase C |
| 7 | Sahayak AI — support assistant | SaaS / AI | RAG chatbot, WhatsApp channel, lead qualification | Phase C |
| 8 | Bharat Movers — logistics | Logistics | Shipment tracking, quote calculator, ops dashboard | Phase C |

**Filter chips:** All · Concept builds · E-Commerce · SaaS / AI · Healthcare · Hospitality · Real Estate · Education

Naming is deliberately Indian but fictional. No real business names, no borrowed logos.

---

## Phases

### Phase P1 — Portfolio system (this session)

Ship the machinery with all 8 projects as case studies, before any demo is deployed.

1. `data/portfolio.js` — every project, its category, case study content and `liveUrl`
2. `/work` — filterable grid, mShots screenshots, Concept build badges
3. `/work/[slug]` — full case study template
4. Nav switched to the buildfirstsite structure: Home · About · Services · Industries · Portfolio · Pricing · Contact
5. `liveUrl: null` until a demo is deployed — the card shows **Demo coming soon** instead of a dead LIVE button, and falls back to a placeholder image

This means the portfolio is complete and honest today, and each demo going live is a one-line data change.

### Phase P2 — First two demo sites

Build and deploy **Tandoor & Co.** and **Sanjeevani Diagnostics** to Vercel.

Each is a small Next.js project, roughly 5–7 pages, built on the same Agon foundation so they double as reusable starting points for real clients in those verticals. Per demo:

- 5–7 pages with genuine India-appropriate content (₹ pricing, Indian menu/test names, Indian cities)
- The one hero feature that sells the category — WhatsApp ordering for the restaurant, home-collection booking for the lab
- Deployed to Vercel, URL added to `data/portfolio.js`
- mShots picks up the screenshot automatically

Estimated: 1–2 days each.

### Phase P3 — Remaining demos

Projects 3–5, then 6–8 as time allows. Same pattern.

### Phase P4 — Replace with real clients

As Indian clients sign, their case studies replace concept builds at the top of the grid. Drop the badge, add real metrics. The concept builds stay below as capability demonstrations.

---

## Rules for case study content

- **No invented metrics.** A concept build has no traffic, no conversion rate and no revenue. Its "outcome" describes what was built and what it demonstrates — never a fabricated percentage.
- **Every concept card is badged**, on the index, on the case study, and in the OG image alt text.
- **Pricing references point to the real ladder** in `data/pricing.js`, so a visitor reading the restaurant case study sees the actual starting price for that build.
- **Location chips are real Indian cities**, chosen to match the vertical (diagnostics in Pune, handloom in Varanasi).

---

## Files

```
data/portfolio.js          all projects + categories + screenshot helper
app/work/page.js           filterable index
app/work/[slug]/page.js    case study template
components/elements/
  PortfolioCard.js         card with badge + LIVE / coming soon
  PortfolioFilters.js      category chips (client component)
```

---

## Open items

- Domain or subdomain pattern for demos (`tandoor.buildoursite.in` vs raw Vercel URLs)
- Whether demos should carry a small "Concept build by Build Our Site" ribbon on the demo site itself
- Calendly equivalent for the "Book a free call" CTA on the India site

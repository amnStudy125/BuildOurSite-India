# Build Our Site India — SEO & Content Sprint Plan

**Live:** https://buildoursite.in (apex canonical, SSL valid, 37 URLs in sitemap)
**Model:** the buildfirstsite.com playbook, re-pointed at Indian search behaviour
**Decisions locked:** English-first with i18n plumbing built now and Hindi in a later stage · 4 verticals sequenced 2+2 · 3 metros + 3 tier-2 city pages · AI-generated consistent image set

---

## What the AUS site actually does (so we copy the structure, not the surface)

Worth stating plainly, because the architecture is the strategy:

| Layer | AUS | Count |
|---|---|---|
| Two URL namespaces | `/blog/[slug]` and `/guides/[slug]` | 20 articles |
| Deep vertical clusters | NDIS (5 posts), tradies (3 posts) | 2 verticals |
| City pages | `/web-design-sydney/` — top-level, not nested | 6 |
| Money pages | `/how-much-does-a-website-cost-australia/`, `/website-hosting-cost-australia/`, `/website-design-quote/` | 7 |
| Lead magnets | `/free-homepage-design/`, `/free-automation-audit/` | 2 |
| Automation sub-pages | `/lead-follow-up-automation/`, `/ai-chatbot-for-business/` … | 5 |
| Local trust signals | Google reviews + "leave a review" links in footer | — |

The thing that made it work is **depth, not breadth**. NDIS alone has five interlinked pieces: cost, checklist, audit process, best designers, SEO. That cluster owns the topic. A single post on twelve topics owns nothing.

### One honest flag on the four verticals

You picked all four — restaurants, clinics, coaching, D2C. Four shallow clusters is the failure mode the AUS site avoided. So the plan **sequences them 2 then 2**: restaurants and clinics first (both already have concept builds, so the demo and the content reinforce each other), coaching and D2C only once the first two are ranking. If the first two stall, we fix them rather than adding a third. That keeps the "go deep" logic while still getting you all four eventually.

---

## What's different about Indian search

Not a copy-paste of the AUS plan. The differences that change decisions:

- **Mobile and 4G decide rankings.** Core Web Vitals on a mid-range Android on 4G is the ranking reality. This is why the image sprint comes early — 18MB of unoptimised JPEGs is currently an SEO problem, not just a performance one.
- **Google Business Profile is most of local SEO.** For "web design company near me" the Business Profile outranks the website. Needs setting up properly, with real reviews.
- **Hinglish queries, English pages.** People type "website banane ka kitna kharcha" but convert on English pages. We write English that *answers* Hinglish intent — exact-match Hindi pages are stage 9, not stage 1.
- **"Company in [city]" is the commercial pattern.** Indians search "website development company in Jaipur" far more than "web designer Jaipur". City page titles must match that phrasing.
- **Price transparency is a differentiator.** Almost no Indian agency publishes rupee prices. You already do. Lean on it hard — it's the single strongest content angle you own.

---

## Sprint 0 — Launch hygiene

**Half a day. Blocks everything else.** The site is live and indexable right now with these faults.

| # | Task | Why it can't wait |
|---|---|---|
| 0.1 | Real phone + WhatsApp in `data/site.js` | Every WhatsApp button on a public site is a dead link |
| 0.2 | `RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM` in Vercel | Form says "Thanks" and delivers nothing — leads lost silently |
| 0.3 | Privacy / Terms / Refund pages written | Collecting names and phones without a privacy policy; Razorpay needs all three |
| 0.4 | GA4 + Search Console, sitemap submitted | **No baseline = no way to prove any of this worked.** Must be day one |
| 0.5 | Google Business Profile created and verified | Longest lead time of anything here — start it now, it takes days |

---

## Sprint 1 — Image system

**2–3 days.** Before any new pages, because every page needs images and doing it twice wastes the work.

- Lock a prompt system: one palette (terracotta / cream / deep teal), one lighting direction, one lens character, so 40 images look like one shoot
- **No third-party branding in frame** — the current set has another company visible in backgrounds
- Generate: 15 service images (currently 13 are byte-identical duplicates), 7 page heroes, 8 blog defaults, OG images per template
- Extend `scripts/prepare-images.py` to batch-convert → WebP at correct ratios
- Target: every image under 150KB, total page weight under 1MB
- Delete the 18MB of unoptimised JPEGs

**Exit:** Lighthouse mobile performance ≥ 90 on home, services, portfolio.

---

## Sprint 2 — Blog engine

**3–4 days.** Port the block renderer from `BLOG-POST-REDESIGN-DEMO.html`.

Data-driven, same discipline as `data/services.js` — posts are typed blocks in `data/blog-content.js`, never hand-written JSX.

**Block types to build:**

| Block | Purpose |
|---|---|
| `answer` | 40–60 words directly answering the title. This is what AI assistants and featured snippets quote — the highest-leverage block on the page |
| `takeaways` | Skimmers get the point in 10 seconds |
| `toc` + progress bar | Sticky nav; jump links can surface as sitelinks in Google |
| `h2` with `oneline` | Each section self-contained and quotable |
| `callout` (tip / warn / honest) | Visual rhythm, flags what matters |
| `compare` | ✗/✓ do-vs-don't, highly scannable |
| `tabs`, `checklist`, `timeline` | Interactive, raises time-on-page |
| `cards`, `stats` | Replace long bullet lists |
| `cta-mini`, author box, `rel` | Conversion and internal linking |

**Routes:** `/blog`, `/blog/[slug]`, `/guides`, `/guides/[slug]`, `/blog/category/[cat]`
**Schema:** Article + FAQPage + BreadcrumbList, with `dateModified` from `updated`
**Rule:** one original inline SVG diagram per post. No stock photos inside articles.

---

## Sprint 3 — Keyword research & content map

**2 days. Do this before writing twenty posts, not after.**

- Keyword research for Indian intent: cost, comparison, "company in [city]", "near me", industry-specific
- Cluster into pillar → supporting, map one keyword to one URL (no cannibalisation)
- Lock the URL map for all of sprints 4–8 up front
- Internal linking plan: every post links to 2 service pages, 1 industry page, 2 sibling posts

**Deliverable:** `CONTENT-MAP.md` — every planned URL, target keyword, intent, internal links, sprint.

---

## Sprint 4 — Vertical 1: Restaurants & cloud kitchens

**1 week.** The pain is urgent, expensive and emotional: aggregator commission at 20–30% per order.

- Upgrade `/industries/restaurants` into a real landing page
- Deploy the **Tandoor & Co.** concept build, wire the live URL into `data/portfolio.js`
- 5 pieces:
  1. What a restaurant website costs in India (2026)
  2. How to take orders on WhatsApp instead of paying aggregator commission
  3. Swiggy/Zomato commission vs your own ordering site — the real maths
  4. Restaurant SEO: getting found for "best biryani near me"
  5. Checklist: 18 things every restaurant website needs
- Internal links wired both directions

---

## Sprint 5 — Vertical 2: Clinics & diagnostics

**1 week.** Same shape. High-intent local search, weak incumbent sites.

- Upgrade `/industries/healthcare`
- Deploy **Sanjeevani Diagnostics**, wire the live URL in
- 5 pieces: clinic website cost · online appointment booking · diagnostics lab website guide · local SEO for clinics · patient data handling checklist
- **Care needed:** health content and patient data claims must stay accurate and conservative. No medical claims, no promises about data compliance we haven't scoped.

---

## Sprint 6 — Money pages

**1 week.** Highest commercial intent on the whole site.

| URL | Target |
|---|---|
| `/how-much-does-a-website-cost-in-india/` | The flagship. Almost nobody publishes real rupee figures |
| `/website-design-quote/` | "get website quote india" |
| `/affordable-website-design-india/` | Budget-led searchers |
| `/website-hosting-cost-india/` | Informational, feeds the main cost page |
| `/free-homepage-design/` | Lead magnet |
| `/free-automation-audit/` | Lead magnet |
| `/hire-web-developer-india/` | Hiring-intent |

---

## Sprint 7 — City pages

**1 week.** 3 metros + 3 tier-2, per your call.

**Metros:** Delhi NCR · Mumbai · Bengaluru
**Tier-2:** Jaipur · Indore · Lucknow

URL pattern `/website-development-company-in-jaipur/` — matches how Indians actually search, better than `/web-design-jaipur/`.

**Rule that decides whether these work:** each page needs genuinely local content — local business examples, city-specific pricing context, local industry mix. Six pages with the city name swapped is a doorway-page pattern Google penalises. If we can't write something real about Indore, we don't publish Indore.

Expect tier-2 to rank in weeks and metros to take many months. That asymmetry is the whole reason for the mix.

---

## Sprint 8 — Verticals 3 & 4

**2 weeks, gated.** Coaching institutes, then D2C / ONDC.

**Gate:** only start once verticals 1 and 2 show ranking movement in Search Console. If they haven't moved, the problem is the formula — fix it on two clusters, not six.

---

## Sprint 9 — i18n plumbing & Hindi pilot

**1 week.** You chose English-first; this is where Hindi lands.

- `next-intl` with `/hi/` prefix routing
- `hreflang` on every page: `en-IN`, `hi-IN`, `x-default`
- Locale switcher in header and footer
- **Pilot only:** translate the 10 pages Search Console shows actually earn impressions
- Native review before publishing — machine-translated Hindi reads badly and will cost trust with exactly the audience it's meant to win

Building the plumbing now and the content later is deliberate: it means no URL migration when Hindi arrives.

---

## Sprint 10 — Authority & conversion

**Ongoing.**

- Website cost calculator (interactive, captures the lead)
- AI readiness assessment
- Google reviews programme — ask every client, link from footer like the AUS site
- Real client case studies replacing concept builds at the top of `/work`
- AI search readiness pass: entity clarity, structured answers, machine-readable pricing

---

## Timeline

| Weeks | Sprints |
|---|---|
| Week 1 | 0 (hygiene) + 1 (images) |
| Week 2 | 2 (blog engine) + 3 (keyword map) |
| Weeks 3–4 | 4 (restaurants) + 5 (clinics) |
| Weeks 5–6 | 6 (money pages) + 7 (city pages) |
| Weeks 7–8 | 8 (verticals 3–4, gated) |
| Week 9 | 9 (i18n + Hindi pilot) |
| Ongoing | 10 |

Roughly **9 weeks to ~75 indexed URLs**, up from 37.

---

## How we'll know it worked

Review fortnightly in Search Console. Honest expectations for a domain with no history:

| Metric | Week 4 | Week 8 | Week 12 |
|---|---|---|---|
| Indexed pages | 50 | 70 | 80+ |
| Impressions/day | 50 | 300 | 1,000 |
| Clicks/day | 2 | 15 | 50 |
| Keywords in top 100 | 20 | 100 | 250 |
| Form enquiries/month | 1–2 | 5 | 12 |

**These are estimates, not promises.** A new domain in a competitive market typically sees little for 8–12 weeks regardless of content quality — that's the sandbox, and no amount of good work shortcuts it. Tier-2 city pages and long-tail cost queries will move first. "Website development company in Mumbai" may take a year or never.

If week 8 shows no impression growth at all, the diagnosis is technical (indexation, Core Web Vitals) before it's content.

---

## Open items

- Real phone, WhatsApp, business email, registered address
- GSTIN and legal entity name for the legal pages
- Google Business Profile — who verifies it, and from what address
- Calendly equivalent for "book a free call"
- Whether concept builds get their own subdomains (`tandoor.buildoursite.in`) or stay on Vercel URLs

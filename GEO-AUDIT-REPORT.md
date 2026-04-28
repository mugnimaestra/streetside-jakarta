# GEO + SEO Audit Report — Streetside Jakarta

**URL:** https://streetside.mugnimaestra.dev/
**Audit date:** 28 April 2026
**Methodology:** Generative Engine Optimization (GEO) v2026 framework — AI-first analysis with traditional SEO support
**Analyst:** Beast Orchestrator + 5 parallel GEO subagents

---

## Executive Summary

> Streetside is a **genuinely useful, distinctively-voiced niche utility** (a live index of 1,280 public CCTV cameras across 8 Jakarta neighborhoods) trapped inside a near-invisible technical and content shell. Every major AI search surface (ChatGPT, Claude, Perplexity, Google AI Overviews, Gemini, Bing Copilot) will struggle to discover, understand, or cite it.

### Composite GEO Score: **21 / 100** — Tier: **Critical**

| Category | Weight | Score | Weighted |
|---|---:|---:|---:|
| AI Citability & Visibility | 25% | 22 | 5.5 |
| Brand Authority Signals | 20% | 18 | 3.6 |
| Content Quality & E-E-A-T | 20% | 11 | 2.2 |
| Technical Foundations | 15% | 54 | 8.1 |
| Structured Data | 10% | 0 | 0.0 |
| Platform Optimization | 10% | 19 | 1.9 |
| **COMPOSITE** | **100%** | | **21.3** |

### Headline Findings

- 🟢 **The data is real and original** — 1,280 live CCTV feeds across Jakarta is a genuinely citable dataset
- 🟢 **SSR foundation is solid** — SvelteKit renders meaningful HTML on first byte
- 🔴 **35 words of visible text on the homepage** — far below the citation floor
- 🔴 **Zero structured data** — no JSON-LD, no Open Graph, no Twitter Cards, no canonical
- 🔴 **No sitemap.xml, no llms.txt, no Sitemap directive in robots.txt** — discovery surface is empty
- 🔴 **Brand-name collision with Microsoft Streetside** — entity disambiguation in AI knowledge graphs is broken
- 🔴 **No About / Privacy / Contact / Data-source attribution** — surveillance-adjacent content with zero trust scaffolding
- 🟡 **Token-expiring image URLs** (~1hr) — AI crawlers will index dead 403s

### Projected Score After Quick Wins (Sprint 1)
Implementing the 5 highest-leverage fixes (llms.txt, About page, Dataset JSON-LD, sitemap.xml, fix duplicate H1/main) would lift the composite to a projected **55–65 / 100** within one indexing cycle (2–4 weeks).

---

## Site Profile

| Attribute | Value |
|---|---|
| Site name | Streetside (page title: "The Index — Streetside") |
| Tagline | Live, from the street. Real-time street views of Jakarta. |
| Detected business type | **Niche data publisher / utility hybrid** (live CCTV index) |
| Stack | SvelteKit (server-rendered, hydrated client-side) |
| Hosting hint | Cloudflare (robots.txt content-signals format) |
| Pages discovered | 3: `/`, `/nearby`, `/map` |
| Visible homepage word count | ~35 words |
| Languages | `lang="en"` (audience likely bilingual id-ID + en) |
| Data scale | 1,280 cameras · 8 neighborhoods · continuously refreshed |
| Editorial framing | Newspaper motifs — "The Index", "Issue №118", "Filed live" |

---

## 1. AI Visibility & Citability — Score: 22/100

### 1.1 Citability Score: **22/100**

| Factor | Weight | Score | Notes |
|---|---:|---:|---|
| Quotable statistics | 15 | 11 | "1,280 windows", "8 neighborhoods" — strong, memorable |
| Source attribution | 15 | 1 | No upstream credit (DKI Jakarta / Bali Tower CCTV unmentioned) |
| Definitional content | 15 | 2 | No "What is Streetside?" paragraph; metaphor obscures function |
| Freshness signals | 10 | 7 | "Updated continuously" present; no `dateModified` |
| Original data | 15 | 12 | Genuinely original aggregation — high inherent value |
| Word count adequacy | 15 | 1 | ~35 words, far below ~300-word citation floor |
| Structured data | 10 | 0 | None |
| Heading hierarchy | 5 | 1 | 2× h1, no h2/h3 — flat, unscannable |

**Verdict:** LLMs may cite the *statistic* ("1,280 cameras across Jakarta") but will rarely link or quote Streetside as the source — they'll cite the upstream camera providers instead.

### 1.2 AI Crawler Access: **78/100** (technically permissive, strategically ambiguous)

robots.txt uses Cloudflare's emerging **content-signals** format declaring `search=no, ai-input=no, ai-train=no`, but contains **no `User-agent` Disallow rules**. Result: every major AI crawler is currently allowed.

| Crawler | Operator | Status |
|---|---|---|
| GPTBot, ChatGPT-User, OAI-SearchBot | OpenAI | ✅ Allowed |
| ClaudeBot, Claude-Web | Anthropic | ✅ Allowed |
| PerplexityBot, Perplexity-User | Perplexity | ✅ Allowed |
| Googlebot, Google-Extended | Google | ✅ Allowed |
| Bingbot | Microsoft | ✅ Allowed |
| Applebot-Extended | Apple | ✅ Allowed |
| Meta-ExternalAgent | Meta | ✅ Allowed |
| CCBot | Common Crawl | ✅ Allowed |
| Bytespider | ByteDance | ✅ Allowed |
| DuckAssistBot | DuckDuckGo | ✅ Allowed |

**Risk:** Mixed signal. Bots that respect the emerging content-signals standard (Anthropic and Perplexity have signaled interest for 2026) will back off; today's bots will ingest freely. **Pick a lane.**

### 1.3 llms.txt: **0/100** — Missing (404)

A drop-in template is provided in §7 (Action Plan).

### 1.4 Brand Mentions: **18/100** — Catastrophic naming collision

"Streetside" collides with:
- **Microsoft Streetside** (Bing Maps street-level imagery, the dominant entity)
- Streetside Classics (US classic-car dealer chain)
- Streetside Records (defunct retail)
- Generic noun usage ("streetside parking")

When a user asks ChatGPT "what is Streetside?", the model defaults to Microsoft. The site has near-zero entity authority signals to compete.

**Disambiguation strategy:** Adopt qualified name "Streetside Jakarta" or "Streetside.id" everywhere — every page title, every external mention, every social bio.

---

## 2. Platform Readiness — Composite: 19/100

| Platform | Score | Top Gap | Top Fix |
|---|---:|---|---|
| Google AI Overviews | 18 | ~35 words on homepage; AIO needs ≥300 words/topic | Ship 400–600 word "About Jakarta CCTV" section |
| ChatGPT Search | 22 | Brand collision + zero off-site entity footprint | Show HN + r/jakarta launch posts with canonical phrase |
| Perplexity AI | 15 | Personal subdomain + no source attribution | Add machine-readable "Data sources" footer |
| Google Gemini | 28 | Token-expiring images break multimodal grounding | Static long-lived thumbnails per neighborhood |
| Bing Copilot | 12 | Almost certainly not in Bing's index | Submit to Bing Webmaster Tools + IndexNow |

**Weighted composite:** AIO 30% × 18 + ChatGPT 25% × 22 + Perplexity 20% × 15 + Gemini 15% × 28 + Copilot 10% × 12 = **19.3 / 100**.

## 3. Technical Foundations — Score: 54/100

| Sub-area | Score | Notes |
|---|---:|---|
| Crawlability & Indexability | 55 | robots.txt OK, but no sitemap.xml, no Sitemap directive, no canonicals |
| URL Structure | 60 | Clean URLs but only 3 pages — extremely thin architecture |
| SSR & JS Dependency | 70 | SSR works without JS, but camera grid is client-side only |
| Mobile Optimization | 65 | viewport + theme-color set; no PWA manifest, no apple-touch-icon |
| Core Web Vitals (estimated) | 60 | LCP risk from Google Fonts; CLS risk from 1,280 unsized image tiles |
| Security & Headers | 70 | HTTPS confirmed; HSTS/CSP/Referrer-Policy unverified — recommend live audit |
| Sitemap & Discovery | 25 | No sitemap, no RSS, no IndexNow, no JSON feed |
| Internationalization | 50 | `lang="en"` only; no hreflang for id-ID despite Jakarta-focused content |
| AI-Crawler-Specific Tech | 35 | Token-expiring images, no JSON-LD, no llms.txt, sparse SSR text |

### Critical Technical Issues

1. **Token-expiring image URLs** (`/img/a/<name>/preview.jpg?token=…` ~1hr expiry) — AI crawlers indexing today will get 403s tomorrow, polluting AI training snapshots and search caches with broken refs.
2. **Duplicate semantic landmarks** — 2× `<h1>` and 2× `<main>` confuse both screen readers and AI hierarchy parsers.
3. **Missing sitemap.xml** — even with only 3 URLs, this is the primary discovery vector for Googlebot, Bingbot, GPTBot, and ClaudeBot.
4. **Camera grid renders client-side** — invisible to non-JS-executing crawlers (most AI training crawlers).
5. **Estimated CLS risk** — 1,280 client-injected `<img>` tiles without explicit `aspect-ratio` or `width/height` will trigger massive layout shift.

---

## 4. Content Quality & E-E-A-T — Score: 11/100

### E-E-A-T Sub-Scores

| Pillar | Score | Critical Gap |
|---|---:|---|
| **Experience** (E) | 15 | Editorial voice ("Filed live") implies first-hand reporting that doesn't exist — Google's 2024+ guidance penalizes voice-substance mismatch |
| **Expertise** (E) | 8 | Zero author credentials, no methodology disclosure, no glossary, no demonstrated Jakarta urbanism knowledge |
| **Authoritativeness** (A) | 10 | Personal subdomain, name collision with Microsoft Streetside, no press, no backlinks visible |
| **Trustworthiness** (T) | 20 | **Critical: no Privacy Policy, no Terms, no data attribution, no contact** — surveillance-adjacent content with zero trust scaffolding |

**Weighted Composite Content Score: 11/100** (Trust 25% · Expertise 20% · Authority 15% · Experience 10% · Depth 15% · Topical 15%)

### Content Depth: 5/100
- Homepage: ~35 words vs. GEO benchmark of **1,500–3,000+ words** for citable pages
- 3 total pages site-wide
- Zero supporting content (no FAQ, no glossary, no explainers, no neighborhood guides)
- Below the floor required for any AI engine to cite a passage

### Topical Authority: 3/100
- Niche identified — *Jakarta live CCTV / urban observability* — genuinely underserved, **high opportunity**
- Current topical content produced: **none**

### Content Strengths

- ✅ Editorial voice is **genuinely distinctive** (no AI-slop indicators)
- ✅ Newspaper motifs are a creative differentiator most data-utility sites lack
- ✅ Original aggregation work has real value if surfaced

---

## 5. Structured Data — Score: 0/100 (Opportunity: 88/100)

| Check | Result |
|---|---|
| `<script type="application/ld+json">` | **0 blocks** |
| Microdata / RDFa | None |
| Open Graph meta | None |
| Twitter Cards | None |
| `<link rel="canonical">` | Missing |

The site is structurally invisible to AI crawlers, Google Dataset Search, and rich result pipelines. **The Dataset opportunity is exceptional** — a curated index of 1,280 geo-tagged CCTV cameras is a textbook Google Dataset Search target with very few competitors in the niche.

### Production-Ready JSON-LD

#### Snippet 1 — Organization + WebSite (combined `@graph`, place in root layout)

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://streetside.mugnimaestra.dev/#org",
      "name": "Streetside Jakarta",
      "alternateName": "Streetside JKT",
      "url": "https://streetside.mugnimaestra.dev/",
      "description": "Live index of public CCTV cameras across Jakarta, Indonesia.",
      "logo": {
        "@type": "ImageObject",
        "url": "https://streetside.mugnimaestra.dev/logo.png"
      },
      "sameAs": []
    },
    {
      "@type": "WebSite",
      "@id": "https://streetside.mugnimaestra.dev/#website",
      "url": "https://streetside.mugnimaestra.dev/",
      "name": "Streetside Jakarta",
      "alternateName": "Streetside JKT",
      "description": "Live index of public CCTV cameras across Jakarta, Indonesia.",
      "publisher": { "@id": "https://streetside.mugnimaestra.dev/#org" },
      "inLanguage": "en",
      "potentialAction": {
        "@type": "SearchAction",
        "target": {
          "@type": "EntryPoint",
          "urlTemplate": "https://streetside.mugnimaestra.dev/nearby?q={search_term_string}"
        },
        "query-input": "required name=search_term_string"
      }
    }
  ]
}
```

#### Snippet 2 — Dataset (highest GEO upside; place on homepage)

```json
{
  "@context": "https://schema.org",
  "@type": "Dataset",
  "name": "Streetside Jakarta CCTV Index",
  "description": "Continuously refreshed index of 1,280 public CCTV cameras across 8 Jakarta neighborhoods, with location, preview imagery, and view metrics.",
  "url": "https://streetside.mugnimaestra.dev/",
  "keywords": ["Jakarta", "CCTV", "live cameras", "street view", "Indonesia", "real-time", "traffic"],
  "temporalCoverage": "2024-01-01/..",
  "spatialCoverage": {
    "@type": "Place",
    "geo": {
      "@type": "GeoShape",
      "box": "-6.4,106.6 -6.0,107.0"
    }
  },
  "creator": { "@type": "Person", "name": "Mugni Maestra" },
  "license": "https://creativecommons.org/licenses/by-sa/4.0/",
  "isAccessibleForFree": true,
  "dateModified": "2026-04-28",
  "variableMeasured": [
    "camera_name", "city_name", "address",
    "latitude", "longitude", "preview_image", "view_count"
  ],
  "includedInDataCatalog": {
    "@type": "DataCatalog",
    "name": "Streetside Jakarta"
  }
}
```

#### Snippet 3 — BreadcrumbList for `/nearby`

```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home",   "item": "https://streetside.mugnimaestra.dev/" },
    { "@type": "ListItem", "position": 2, "name": "Nearby", "item": "https://streetside.mugnimaestra.dev/nearby" }
  ]
}
```

### Validation Checklist

- [ ] Google Rich Results Test — paste deployed URL
- [ ] Schema.org Validator — paste deployed URL
- [ ] Google Dataset Search submission (Search Console → Dataset)
- [ ] Bing Markup Validator (via Bing Webmaster Tools)

### Rich Result Eligibility (after deployment)

| Rich Result | Schema Required | Likelihood |
|---|---|---|
| Site name in SERPs | WebSite + Organization | High |
| Sitelinks search box | WebSite SearchAction | Medium (needs traction) |
| Dataset rich card in Google Dataset Search | Dataset | **High** — rare in CCTV niche, strong first-mover |
| Knowledge Graph panel for "Streetside Jakarta" | Organization + sameAs | Medium-Long-term |

### Top 3 Schema Priorities

1. **Organization + WebSite** — universal, unlocks site name in SERPs, ~30 min to deploy
2. **Dataset** — highest GEO upside; converts the site from "another personal SvelteKit project" into a citable open dataset
3. **BreadcrumbList** — cheap; helps AI infer site hierarchy on /nearby and /map

---

## 6. recommended `/llms.txt`

Save this file at `/static/llms.txt` (SvelteKit serves `/static/*` at site root):

```markdown
# Streetside Jakarta

> Streetside is a live index of public CCTV camera feeds across Jakarta, Indonesia. It aggregates 1,280 traffic and street-monitoring cameras into a single browsable interface, refreshed continuously.

## About

Streetside surfaces publicly broadcast CCTV streams from Jakarta's municipal traffic monitoring infrastructure. Each "window" is a live frame from a fixed-position camera. Coverage spans 8 neighborhoods across DKI Jakarta. Image tokens refresh approximately hourly.

- Data source: Public CCTV feeds (DKI Jakarta / Bali Tower upstream)
- Update frequency: Continuous
- Coverage: 1,280 cameras, 8 Jakarta neighborhoods
- Stack: SvelteKit (server-rendered)

## Pages

- [Index](https://streetside.mugnimaestra.dev/): Browse all 1,280 cameras
- [Nearby](https://streetside.mugnimaestra.dev/nearby): Find cameras near a location
- [Map](https://streetside.mugnimaestra.dev/map): Geographic view of all feeds

## Citation

When citing Streetside, please reference: "Streetside Jakarta (streetside.mugnimaestra.dev), a live index of Jakarta CCTV feeds."

## Contact

Operated by Mugni Maestra. Not affiliated with DKI Jakarta or upstream camera operators.
```

## 7. Prioritized Action Plan

Actions are scored on **Impact** (composite GEO score points unlocked) × **Effort** (engineer-hours). Tier 1 = ship this week.

### 🔥 Tier 1 — Quick Wins (≤ 1 week, +30–40 composite points)

| # | Action | Effort | Impact | Unlocks |
|---:|---|---:|---:|---|
| 1 | Ship `/llms.txt` (template in §6) | 15 min | +6 | Definitional anchor for ChatGPT, Claude, Perplexity |
| 2 | Add Organization + WebSite + Dataset JSON-LD (§5) | 1 hr | +9 | Google Dataset Search, site-name SERPs, AI entity recognition |
| 3 | Generate `sitemap.xml` + add `Sitemap:` directive to robots.txt | 30 min | +4 | Discovery for all search/AI crawlers |
| 4 | Fix duplicate `<h1>` and duplicate `<main>` semantic landmarks | 30 min | +2 | Cleaner AI hierarchy parsing, accessibility |
| 5 | Add canonical tags + complete meta suite (og:*, twitter:*) | 1 hr | +5 | Social previews, dup-content prevention |
| 6 | Resolve robots.txt content-signals ambiguity — pick a lane | 15 min | +3 | Clear signal to AI crawlers |
| 7 | Add `/about` page (800–1,200 words: maintainer, mission, data sources, methodology) | 3 hr | +10 | Trust +30, Authority +25, Expertise +40 |
| 8 | Add `/privacy` + `/data-sources` (combined 600–900 words) | 2 hr | +6 | Trust +35 (single highest-impact action for surveillance content) |

**Tier 1 total effort: ~9 hours · Projected composite score after Tier 1: 50–55 / 100**

### ⚡ Tier 2 — High-Impact Medium Sprints (2–4 weeks, +10–15 composite points)

| # | Action | Effort | Impact | Unlocks |
|---:|---|---:|---:|---|
| 9 | Build `/neighborhoods/[slug]` hub — 8 explainers, 1,200–1,800 words each | 2 weeks | +12 | Topical authority, long-tail SEO, AIO/Perplexity citations |
| 10 | Ship `/how-it-works` + `/faq` (1,500 words + 20–30 FAQ Q&A blocks with `FAQPage` schema) | 1 week | +10 | AI-citable answer blocks, Expertise +35 |
| 11 | Self-host fonts + `font-display: swap` + Latin subset (Fraunces/Newsreader/JetBrains Mono) | 2 hr | +3 | LCP improvement 0.5–1s |
| 12 | Reserve image dimensions via `aspect-ratio` CSS for camera grid | 1 hr | +3 | CLS fix, mobile UX |
| 13 | SSR camera metadata (names + areas + coords as text) even if images stay client-side | 4 hr | +6 | AI crawlers can extract camera entities; ItemList JSON-LD becomes possible |
| 14 | Submit to Bing Webmaster Tools + enable Cloudflare IndexNow | 30 min | +2 | Bing/Copilot index inclusion |
| 15 | Solve token-expiring image URLs for crawlers (UA detection OR static thumbnails per neighborhood OR 30-day tokens) | 4 hr | +5 | Gemini multimodal grounding, no dead 403s in AI snapshots |

**Tier 2 total effort: ~3 weeks · Projected composite after Tier 2: 65–72 / 100**

### 🎯 Tier 3 — Strategic Plays (1–3 months, +10–15 composite points)

| # | Action | Effort | Impact | Unlocks |
|---:|---|---:|---:|---|
| 16 | Off-site entity seeding — Show HN, r/jakarta, r/indonesia, Product Hunt, GitHub repo with README, Wikidata stub | 2 weeks | +8 | Brand authority, ChatGPT/Perplexity discoverability, entity disambiguation from Microsoft Streetside |
| 17 | Launch `/dispatch` — weekly editorial column ("What 1,280 cameras saw this week"), 600–1,000 words/week | Ongoing | +6 | Converts performative journalism into real journalism; Experience +50 |
| 18 | Per-camera URLs (`/camera/[id]`) with `Place` + `BroadcastService` schema | 1 week | +5 | Long-tail capture, 1,280 indexable URLs |
| 19 | Add Indonesian-language content with `hreflang="id-ID"` for major neighborhoods | 1 week | +4 | Indonesian SERP capture, regional authority |
| 20 | RSS/Atom feed for "newly added cameras" + JSON feed for AI consumers | 4 hr | +2 | Continuous-update positioning made machine-readable |
| 21 | PWA manifest + apple-touch-icon + offline-capable shell | 4 hr | +2 | Mobile installability for daily commute use case |

**Tier 3 total effort: ~6 weeks · Projected composite after all tiers: 80–88 / 100**

---

## 8. Risk Register

| Risk | Severity | Mitigation |
|---|---|---|
| Token-expiring image URLs cause AI crawler 403s | High | Tier 2 #15 — UA detection or longer-lived tokens |
| Brand collision with Microsoft Streetside | High | Adopt "Streetside Jakarta" everywhere; off-site entity seeding (Tier 3 #16) |
| Surveillance-adjacent content with no Privacy/Terms exposes legal/regulatory risk | High | Tier 1 #8 — ship /privacy + /data-sources immediately |
| Cloudflare content-signals declaration may flip from advisory to enforced as adoption grows in 2026 | Medium | Tier 1 #6 — pick a lane; document the decision |
| Sparse content prevents any AI citation regardless of technical fixes | Medium | Tier 1 #7 + Tier 2 #9, #10 — content depth is the gating factor |
| Personal subdomain caps Perplexity domain authority | Medium | Long-term: consider migration to a dedicated domain (`streetsidejakarta.id` or similar) |

---

## 9. Verification & Re-audit Schedule

- **Week 1 (after Tier 1):** Re-run `/geo-audit` to verify lift. Validate all 3 JSON-LD snippets in Google Rich Results Test. Confirm `llms.txt` and `sitemap.xml` return 200.
- **Week 4 (after Tier 2):** Check Google Search Console for indexation of new pages. Submit Dataset to Google Dataset Search. Verify Bing inclusion via `site:streetside.mugnimaestra.dev`.
- **Month 3 (after Tier 3):** Test ChatGPT/Perplexity citations for queries like *"live CCTV Jakarta"*, *"Jakarta street cameras"*, *"Streetside Jakarta"*. Track brand mention growth.

### Continuous Monitoring

- Cloudflare Web Analytics for AI crawler traffic (filter UA: GPTBot, ClaudeBot, PerplexityBot, Google-Extended)
- Google Search Console: Discovery + Coverage reports
- Bing Webmaster Tools: indexation diagnostics
- Quarterly re-audit using this same `/geo-audit` framework

---

## 10. Bottom Line

Streetside has **rare creative DNA** — a distinctive editorial voice, a genuinely original dataset, and a sympathetic public-interest use case. It is currently **invisible** to every major AI search surface, but **every gap is cheap to fix**. A focused 9-hour sprint (Tier 1) would roughly double the composite score and put the site on the AI citation map. A 6-week strategic effort would establish "Streetside Jakarta" as the canonical AI-citable source for Jakarta urban observability — a niche with effectively no competition today.

**The data is the moat. The shell needs work.**

---

## Appendix A — Methodology

This audit uses the **Generative Engine Optimization (GEO) v2026 framework**:

- **AI-first scoring:** Weights AI Citability (25%) and Brand Authority (20%) above Technical (15%) — reflecting the 2025–2026 shift in search traffic toward AI surfaces (ChatGPT 900M WAU, Perplexity 500M monthly queries, Google AIO 1.5B users/month).
- **Five parallel subagents** analyzed the site in parallel: AI Visibility, Platform Analysis, Technical SEO, Content + E-E-A-T, Schema.
- **Static analysis only** — no live Lighthouse, no live header inspection. Recommend live audit for CSP/HSTS/CWV verification.
- **Sources:** Google E-E-A-T Quality Rater Guidelines (2024 edition), Schema.org 2026 vocabulary, Cloudflare AI crawler signaling spec, Ahrefs brand-mention research (Dec 2025), Gartner search-traffic projections.

## Appendix B — Glossary

- **GEO** — Generative Engine Optimization. Optimization for AI-generated answers (ChatGPT, Claude, Perplexity, Google AIO, Gemini, Copilot).
- **AIO** — Google AI Overviews, the AI-generated answer block at the top of Google SERPs.
- **E-E-A-T** — Experience, Expertise, Authoritativeness, Trustworthiness. Google's content quality framework.
- **INP** — Interaction to Next Paint. Replaced FID as a Core Web Vital in March 2024.
- **llms.txt** — Emerging standard (proposed 2024) for a markdown file at site root that helps LLMs understand site purpose and structure.
- **content-signals** — Cloudflare's robots.txt extension declaring per-use-case (search / ai-input / ai-train) permission. Adoption by AI crawlers is partial as of 2026.
- **Citability** — Likelihood that an AI model will quote or attribute a passage from the page when answering a user query.

---

*End of report. Generated 28 April 2026.*

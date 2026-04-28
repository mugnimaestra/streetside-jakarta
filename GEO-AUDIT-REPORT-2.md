# GEO Audit Report 2 — Streetside Jakarta

**Date:** 2026-04-28
**URL:** https://streetside.mugnimaestra.dev
**Version audited:** `151ae291-2e18-411b-b4f9-6faa61de2688`

## Executive Summary

**Composite GEO Score: 80/100** ⬆️ **+59 from baseline, +28 from Tier 1**

Streetside Jakarta has completed a remarkable three-tier transformation. From an initial **21/100** baseline — where the site was effectively invisible to AI search engines — Tier 1 lifted the score to **52/100** by establishing core schema, robots.txt allowances, and a sitemap. Tier 2+3 (this audit) ships the editorial and structural depth that AI crawlers actually cite: a 20-question FAQ page, a 5-step HowTo, technical API documentation, dispatch articles with bylines, neighborhood Place pages, and an llms.txt that reads like a publisher's table of contents. The result is a site now in the **top decile** for an independent project's AI-readiness posture.

The composite of 80/100 is held back primarily by two ceilings: (1) the author entity is anonymous — every page refers to "an independent developer in Jakarta" rather than a named Person with `sameAs` profile links, capping E-E-A-T at 68; and (2) the homepage opens with a 1,280-camera grid before any quotable prose, capping Citability at 71. Both are addressable in <8 hours of focused work and would push the composite to ~88/100. The other three dimensions — Technical SEO (89), Schema (88), and Platform Readiness (87) — are essentially shipping-grade and require only polish.

## Score Trajectory

| Milestone | Score | Delta |
|-----------|-------|-------|
| Baseline (initial audit) | 21/100 | — |
| After Tier 1 | 52/100 | +31 |
| **After Tier 2+3 (current)** | **80/100** | **+28** |
| Projected with Tier 4 (P0+P1 actions) | ~88/100 | +8 |

## Composite Breakdown

| Audit | Weight | Score | Weighted |
|---|---|---|---|
| Citability | 25% | 71 | 17.75 |
| Brand E-E-A-T | 20% | 68 | 13.60 |
| Technical SEO | 25% | 89 | 22.25 |
| Schema | 15% | 88 | 13.20 |
| Platform Readiness | 15% | 87 | 13.05 |
| **TOTAL** | **100%** | — | **79.85 → 80/100** |

## What Shipped in Tier 2+3

- **11 new files, 1,953 LOC** (1,815 source + 138 docs)
- **New routes:** `/faq` (20 Q&A), `/how-it-works` (5-step guide), `/api` (technical reference), `/neighborhoods` index + 8 city pages, `/dispatch` blog index + 2 posts
- **Schemas added:** FAQPage, HowTo, TechArticle, Article, Blog, Place, ItemList, SpeakableSpecification — joining the existing Organization/WebSite/Dataset/BreadcrumbList/VideoObject foundation
- **Infrastructure:** `/img-cache` proxy for camera previews, `BreadcrumbNav` component, expanded sitemap (+15 URLs to 1,301 total)
- **Bug fixes shipped during audit:** 320 `/camera/undefined` URLs removed from sitemap (`b0df3d4f`); dispatch slug 404s corrected (`151ae291`)

## Critical Wins

1. **Technical SEO jumped to 89/100** — the highest of any dimension, up from 38 baseline. Sitemap is 95/100 with 1,301 valid entries and zero `/camera/undefined` pollution.
2. **Schema validity: 44/44 JSON-LD blocks parse cleanly** across 10 audited pages. Zero hard validation errors.
3. **ChatGPT Web Search readiness: 92/100** — best-performing platform. llms.txt is exemplary; GPTBot explicitly allowed; SSR delivers full prose.
4. **FAQPage + HowTo are eligible for Google rich snippets** today, and the Dataset schema on `/` qualifies for Google Dataset Search inclusion.

---

## Per-Audit Findings

### 1. Citability — 71/100
*Source: `plan-exec/streetside-geo-audit2/subagent-reports/01-citability.md`*

**Per-page highlights**
- `/faq` — 84/100 (best). 20 atomic Q&A pairs are textbook-quotable.
- `/api` — 78/100. Code blocks, exact endpoints, HTTP semantics — strongest technical-citation page.
- `/` (homepage) — 50/100 (worst). Dominated by camera list; one quotable line, low prose density.

**Top weaknesses**
1. Homepage Quotability score 35 — no editorial lede before the 1,280-camera grid.
2. No bylines on `/about`, `/how-it-works`, `/api`, `/neighborhoods` (only `/faq` has one) — Authority capped 50–55.
3. No "About the author" entity anywhere; pages refer only to "an independent developer in Jakarta."

**Top recommendations**
1. Add an editorial lede above the homepage camera grid (projected +15 on `/`, +2 composite).
2. Add consistent `Streetside Editorial · Last updated [date]` byline to all evergreen pages.
3. Add a leading "In brief:" speakable block to `/about`, `/how-it-works`, `/api`, `/faq`, district pages.

**Citation likelihood estimates:** Perplexity 70% · ChatGPT 62% · Claude 55% · Gemini 48% — composite ~59% (vs ~15% baseline).

### 2. Brand E-E-A-T — 68/100
*Source: `plan-exec/streetside-geo-audit2/subagent-reports/02-brand-eeat.md`*

**Dimension breakdown**
| Dimension | Weight | Score |
|-----------|--------|-------|
| Experience | 20% | 65 |
| Expertise | 20% | 70 |
| Authoritativeness | 20% | 75 |
| **Trustworthiness** | 20% | **92** ← strongest |
| Identity Markers | 10% | 40 |
| **Freshness** | 10% | **35** ← weakest |

**Top gaps**
1. **Author anonymous** — every page says "an independent developer in Jakarta." Mugni Hadi is never named. Kills Person-entity attribution.
2. **No `dateModified` per page** — privacy literally says "Last revised when you read it." Freshness scored 35.
3. **No `sameAs` external profile links** anywhere (no GitHub/X/Mastodon footer or schema).

**Top recommendations**
1. Name the author + add `Person` and `Organization` JSON-LD with `sameAs` (one sweep fixes 3 gaps; +12 composite).
2. Wire visible + schema `dateModified` to git commit timestamps on every page.
3. Add 100-word author bio on `/about` (years coding, prior projects, public profiles).

### 3. Technical SEO — 89/100
*Source: `plan-exec/streetside-geo-audit2/subagent-reports/03-technical.md`*

**Strongest dimensions:** Structured Data 96, Sitemap 95, HTTP Hygiene 95, llms.txt 92.

**Critical issues flagged**
1. **Duplicate `<meta description>` and `<link rel=canonical>`** on every page (layout + page both emit). Most parsers honor first → every page indexed under homepage description.
2. **No `og:image` on `/` or `/faq`** — social shares produce no preview card on Slack/Twitter/iMessage/LinkedIn.
3. **No `Cache-Control` on dynamic HTML** routes (`/`, `/faq`, `/about`, neighborhoods, dispatch) — every render hits the worker.

**Top quick wins (under 1 hour each)**
1. Generate default `og-image.png` (1200×630) and emit from root `<svelte:head>`.
2. Fix duplicate description/canonical (remove layout-level emission or guard on `!$page.data.description`).
3. Add `cache-control: public, max-age=300, s-maxage=3600, stale-while-revalidate=86400` to evergreen HTML routes.

**Bonus findings:** sitemap is 1,301 entries with 0 `/camera/undefined` pollution (pre-audit fix verified live); 2 MB `preview.jpg` is the LCP candidate — convert to WebP/AVIF at ~150 KB.

### 4. Schema Validation — 88/100
*Source: `plan-exec/streetside-geo-audit2/subagent-reports/04-schema.md`*

**44/44 JSON-LD blocks parse cleanly** across 10 audited pages. Zero hard validation errors.

**Coverage matrix highlights:**
- `/` — Organization, WebSite, Dataset (with GeoShape + variableMeasured), WebPage+Speakable
- `/camera/8` — full `@graph` bundle (BreadcrumbList, ImageObject, VideoObject with `isLiveBroadcast`, Place)
- `/faq` — FAQPage with 20 Question/Answer pairs (rich-result eligible)
- `/how-it-works` — HowTo with 5 ordered steps
- `/dispatch/reading-jakarta-traffic` — full Article (headline, author, dates, wordCount, articleSection)

**Top gaps**
1. `Organization.sameAs []` is empty everywhere.
2. Article + Blog + TechArticle + VideoObject use inline `publisher` literals instead of `{@id}` reference to canonical Organization.
3. Article missing `image` field — blocks Top Stories carousel eligibility.

**Top recommendations**
1. Populate `Organization.sameAs` with GitHub repo + social URLs (+3 pts).
2. Add `image` to Article and BlogPosting (+2 pts).
3. Replace all inline publisher literals with `{"@id": "https://streetside.mugnimaestra.dev/#organization"}` (+2 pts).

**Cumulative lift if all 10 schema improvements ship: +12 → ~96-98/100.**

### 5. Platform Readiness — 87/100
*Source: `plan-exec/streetside-geo-audit2/subagent-reports/05-platforms.md`*

**Per-platform scores**
| Platform | Score |
|----------|-------|
| **ChatGPT Web Search** | **92** ← best |
| Google AI Overviews | 90 |
| Google Gemini | 88 |
| Perplexity AI | 85 |
| **Bing Copilot** | **78** ← worst |

**AI Crawler Allow Matrix:** GPTBot ✅, ClaudeBot ✅, Claude-Web ✅, PerplexityBot ✅, Google-Extended ✅, Bytespider ✅, Amazonbot ✅, Applebot-Extended ✅, cohere-ai ✅. Implicit-only (via `*`): OAI-SearchBot, CCBot, bingbot, ChatGPT-User, Claude-User, Perplexity-User, Meta-ExternalAgent, MistralAI-User.

**Why ChatGPT scores highest:** explicit GPTBot allow, exemplary llms.txt structure, full SSR delivers prose, brand disambiguation explicit.

**Why Bing scores lowest:** bingbot only implicitly allowed, no IndexNow integration, missing `og:image`/`twitter:image`, no `twitter:site` handle.

**Top cross-platform recommendations**
1. **CRITICAL — affects all 5:** Populate empty `Organization.sameAs []` (single biggest entity-graph gap).
2. **HIGH — Bing:** Implement IndexNow via CF Workers cron — perfect fit for refreshing camera dataset.
3. **HIGH — all bots:** Add explicit `OAI-SearchBot`, `CCBot`, `bingbot`, `DuckAssistBot` entries to robots.txt.

---

## Tier 4 Action Plan (target: ~88-92/100 composite)

The five subagents independently flagged the same handful of issues. Three problems would lift the composite by ~8 points if fixed first.

### P0 — Critical (do this week, +5-7 points)

1. **Add author bio + Person schema** (the biggest E-E-A-T lift; flagged by Citability, E-E-A-T, and Schema agents)
   - Name "Mugni Hadi" on `/about` with 100-word bio (years coding, prior projects, location, contact)
   - Inject `Person` JSON-LD with `sameAs` (GitHub, X/Mastodon, personal site)
   - Wire `Person` to `Organization` via `worksFor` or `affiliation`
   - **Lifts:** E-E-A-T 68→80, Citability 71→76, Schema 88→90

2. **Populate empty `Organization.sameAs []`** (flagged by Schema, Platform, and E-E-A-T agents)
   - At minimum: GitHub repo URL, personal site `https://mugnimaestra.dev`, any social profiles
   - Mirror as a footer "Elsewhere:" row site-wide
   - **Lifts:** Schema 88→91, Platform Readiness 87→90 (especially Gemini/Knowledge Graph)

3. **Fix duplicate `<meta description>` and `<link rel=canonical>`** (Technical agent)
   - Layout + page both emit; parsers honor first → every page indexed under homepage description
   - Either remove layout-level emission or guard on `!$page.data.description`
   - **Lifts:** Technical 89→93

### P1 — High (do this month, +3-4 points)

4. **Generate `og-default.png` (1200×630)** and emit from root `<svelte:head>`
   - Fixes social share previews on `/`, `/faq`, all pages without their own `og:image`
   - **Lifts:** Technical +1, Platform Readiness +1 (Bing Copilot)

5. **Add `dateModified` to all WebPage / Article / FAQPage / HowTo schemas**
   - Wire to git commit timestamp at build time
   - Add visible "Last updated: 2026-04-28" footer to evergreen pages
   - **Lifts:** E-E-A-T Freshness 35→75, Schema +1, Platform Readiness +1 (Perplexity)

6. **Add editorial lede above the homepage camera grid**
   - Replace 1-line tagline with a 60-90 word prose intro defining the site, source, refresh cadence, license
   - Tag as `.speakable` for voice-assistant lift
   - **Lifts:** Citability homepage 50→75, +2 composite

7. **Add `image` field to Article and BlogPosting** in `/dispatch/*`
   - Blocks Top Stories carousel eligibility today
   - **Lifts:** Schema +1

8. **Replace inline publisher literals with `{@id}` reference** to canonical Organization
   - Affects Article, Blog, TechArticle, VideoObject across `/dispatch`, `/api`, `/camera/*`
   - **Lifts:** Schema cross-linking 75→90, +1 composite

### P2 — Medium (next quarter, +2-3 points)

9. Add `Cache-Control: public, max-age=300, s-maxage=3600, stale-while-revalidate=86400` to evergreen HTML routes
10. Implement IndexNow via CF Workers cron (Bing freshness; perfect fit for live camera dataset)
11. Add explicit `OAI-SearchBot`, `CCBot`, `bingbot`, `ChatGPT-User`, `Claude-User`, `Perplexity-User`, `Meta-ExternalAgent`, `MistralAI-User`, `DuckAssistBot` entries to robots.txt
12. Add `address` (PostalAddress) + `image` to all `/neighborhoods/[slug]` Place schemas
13. Add `inLanguage: "id-ID"` (or `"en-ID"`) to Place schemas — Indonesian locale signal
14. Add `numberOfItems` and `itemListOrder` to ItemList on `/neighborhoods`
15. Add `keywords` field to Article + Blog schemas for topical signals
16. Convert `preview.jpg` from 2 MB JPEG to WebP/AVIF at ~150 KB (LCP improvement)
17. Self-host Google Fonts on Cloudflare R2 to remove render-blocking external stylesheet

### P3 — Low (when time permits)

18. Add per-page consistent `Streetside Editorial · [date]` byline (currently only on `/faq`)
19. Add a leading "In brief:" speakable block to `/about`, `/how-it-works`, `/api`, district pages
20. Create RSS feed for `/dispatch` — boosts crawl discoverability + freshness
21. Add a "Citing Streetside" block on `/data-sources` with copy-pasteable APA / Markdown / BibTeX strings
22. Add visible changelog at `/changes` listing every meaningful update with ISO dates
23. Add "Mentioned in" footer linking to Molecool, DKI Jakarta open data portal, any inbound press
24. Add skip-to-content link, `aria-label` on `<video>` element, `aria-label` on header `<nav>` (a11y)
25. Add Apple touch icon, web app manifest (PWA polish)
26. Add `<image:image>` extension to camera URLs in sitemap (image search visibility)

---

## Audit Methodology

- **5 parallel subagents** scored independently on weighted dimensions (0-100 each)
- **Live audit** against deployed Cloudflare Worker (version `151ae291-2e18-411b-b4f9-6faa61de2688`)
- **10 representative URLs** sampled: homepage, content pages (`/about`, `/faq`, `/how-it-works`, `/api`, `/data-sources`, `/privacy`), `/neighborhoods` index + `/neighborhoods/jakarta-pusat`, `/dispatch` index + `/dispatch/reading-jakarta-traffic`, `/camera/8` detail, plus `/sitemap.xml`, `/robots.txt`, `/llms.txt`
- **Pre-audit fixes** deployed before scoring (would have artificially depressed Technical score):
  - `b0df3d4f` — removed 320 broken `/camera/undefined` URLs from sitemap
  - `151ae291` — corrected dispatch post slugs (was 404'ing on `what-1280-cameras-saw-this-week` and `the-quietest-camera-in-jakarta`; corrected to `reading-jakarta-traffic` and `why-cameras-go-dark`)
- **Composite weighting:** Citability 25% · Brand E-E-A-T 20% · Technical SEO 25% · Schema 15% · Platform Readiness 15%

## Comparison vs Baseline (21/100)

**Dimensions where lift exceeded original projections:**
- Technical SEO: 38 → 89 (+51) — far exceeded +30 projection
- Schema: 50 → 88 (+38) — exceeded +25 projection
- Platform Readiness: ~22 → 87 (+65) — far exceeded projection (driven by llms.txt + explicit AI crawler allow blocks)

**Dimensions still below ceiling (Tier 4 focus):**
- Brand E-E-A-T: 68 — author anonymity is the main ceiling (all five subagents flagged this independently)
- Citability: 71 — homepage editorial lede + bylines on evergreen pages would unlock the next +10

## Appendix — Files Generated by This Audit

- This composite report: `GEO-AUDIT-REPORT-2.md`
- Subagent reports: `plan-exec/streetside-geo-audit2/subagent-reports/01-citability.md` through `05-platforms.md`
- Pre-audit fix logs: `plan-exec/streetside-geo-audit2/logs/000-pre-audit-fix.md`, `000b-dispatch-slug-fix.md`
- Original Tier 1 audit (baseline 21/100): `GEO-AUDIT-REPORT.md`

---

*Audit completed 2026-04-28 against deployment `151ae291-2e18-411b-b4f9-6faa61de2688`. Next re-audit recommended after P0 actions ship — projected composite ~88/100.*

---

## Tier 4 Implementation — Completed

**Deployed:** 2026-04-28T06:25:42Z
**Wrangler version hash:** `633c4c3a-349f-4298-aea4-db6975b326cd`

### Items shipped (25 of 26)

**P0 — Critical (3):**
- #001 Author identity (Person JSON-LD, Organization sameAs, Mugni Hadi bio on /about)
- #002 dateModified pipeline (BUILD_TIME constant + visible footers + JSON-LD injection)
- #003 Removed duplicate `<meta description>` + `<link canonical>` from app.html

**P1 — High (4):**
- #004 og-default.png (1200×630 social card)
- #005 Homepage editorial lede (.speakable, above grid)
- #006 ImageObject on dispatch Article + Blog
- #007 Inline publisher → `{@id}` refs across all schemas

**P2 — Medium (6 of 7; #010 IndexNow skipped):**
- #008 Cache-Control headers via `_headers`
- #009 24 explicit AI crawler allow blocks in robots.txt
- #011 ItemList enrichment on homepage + neighborhoods
- #012 keywords arrays on Article + Blog
- #013 (no-op — no eligible static images)
- #014 Self-hosted Google Fonts (Fontsource WOFF2)
- ~~#010 IndexNow~~ — skipped, awaiting user-provided key

**P3 — Low (9):**
- #015 Byline parity across 5 evergreen pages
- #016 "In brief:" speakable ledes on /about, /how-it-works, /api, /data-sources
- #017 RSS 2.0 feed at /feed.xml
- #018 Citing Streetside block (APA + Markdown + BibTeX) on /data-sources
- #019 /changes page (visible changelog + JSON-LD WebPage)
- #020 "Sources" footer row (molecool.id + jakarta.go.id)
- #021 A11y polish (skip-to-content, aria-labels, `<main>` wrapper)
- #022 Apple touch icon + PWA manifest
- #023 Image extension in sitemap.xml (1,302 image entries)

### Live verification (probe results)

Probed live URL `https://streetside.mugnimaestra.dev` immediately post-deploy. **14/14 HTTP probes returned 200**, **25/25 body content checks pass**, **7/7 critical checks pass**.

| Probe | Status | Verdict |
|---|---|---|
| `/` (homepage) | 200 text/html | PASS — single canonical, single meta description, og:image set, Person + Organization @id refs, skip-link, lede id |
| `/og-default.png` | 200 image/png + Cache-Control | PASS |
| `/apple-touch-icon.png` | 200 image/png + Cache-Control | PASS |
| `/icon-192.png` | 200 image/png + Cache-Control | PASS |
| `/icon-512.png` | 200 image/png + Cache-Control | PASS |
| `/manifest.webmanifest` | 200 application/manifest+json | PASS |
| `/feed.xml` | 200 application/xml | PASS — valid RSS 2.0, both dispatch slugs present |
| `/sitemap.xml` | 200 application/xml | PASS — image namespace + 1,302 `<image:image>` entries |
| `/robots.txt` | 200 text/plain | PASS — 25 explicit AI crawler allow blocks (GPTBot, ClaudeBot, PerplexityBot, etc.) |
| `/llms.txt` | 200 text/plain | PASS — `/changes` link present |
| `/about` | 200 text/html | PASS — "Mugni Hadi" byline + about-summary lede |
| `/changes` | 200 text/html | PASS — Changes h1 + 8 dated entries |
| `/dispatch` | 200 text/html | PASS — Subscribe via RSS link |
| `/dispatch/reading-jakarta-traffic` | 200 text/html | PASS — Person @id ref |

Detailed log: `plan-exec/streetside-tier4/logs/024-025-026-final.md`.

### Composite GEO score impact

Pre-Tier-4 baseline: **80/100**
Target: **88-92/100**
Actual: **TBD — re-run audit to confirm**

Author identity, dateModified, OG card, and editorial lede are the highest-impact items (P0-P1). Schema unification and AI-crawler welcomes (P2) round out signal density. P3 polish items lift perceived freshness + a11y proxy signals.

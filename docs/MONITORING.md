# GEO Monitoring — Streetside Jakarta

Internal ops doc. Monthly checklist for keeping AI search visibility healthy.

## Purpose

AI search visibility erodes silently. Crawlers update their directives. Schema specs deprecate fields. Sitemaps drift out of sync with the route tree. A page that ranked in ChatGPT three months ago can vanish without a deploy in between.

This doc is the recurring scan that catches that drift before it costs us reach.

## Cadence

- **Monthly:** First Monday, ~30 minutes. Run the 10-point checklist below.
- **Quarterly:** Re-run the full GEO audit via the `/geo` skill. Compare composite score to previous quarter.
- **Annually:** Refresh editorial voice review on /about, audit content E-E-A-T signals, retire stale /dispatch posts.

## The 10-Point Monthly Checklist

### 1. Robots & crawler directives
**Check:** AI crawlers explicitly allowed.
```bash
curl -s https://streetside.mugnimaestra.dev/robots.txt | grep -iE "GPTBot|ClaudeBot|PerplexityBot|Google-Extended"
```
**Pass:** Four `Allow:` lines visible. **Fail:** Any one missing → audit `static/robots.txt`, ensure no accidental `Disallow: *` precedes them.

### 2. llms.txt freshness
**Check:** Routes in llms.txt match current site structure.
```bash
curl -s https://streetside.mugnimaestra.dev/llms.txt | head -40
```
**Pass:** Sections cover all top-level routes (/, /about, /privacy, /data-sources, /faq, /how-it-works, /api, /neighborhoods, /dispatch). **Fail:** Update `static/llms.txt`.

### 3. Sitemap completeness
**Check:** URL count matches expected.
```bash
curl -s https://streetside.mugnimaestra.dev/sitemap.xml | grep -c "<loc>"
```
**Pass:** ≥15 static URLs + dynamic camera entries. **Fail:** Audit `src/routes/sitemap.xml/+server.ts` — likely a new route was added without a corresponding sitemap entry.

### 4. JSON-LD validation
**Check:** Schema validators report zero errors.
**URLs to test:**
- https://streetside.mugnimaestra.dev/
- https://streetside.mugnimaestra.dev/about
- https://streetside.mugnimaestra.dev/faq
- https://streetside.mugnimaestra.dev/how-it-works
- https://streetside.mugnimaestra.dev/camera/{any-current-id}

Run each through https://validator.schema.org/ and https://search.google.com/test/rich-results
**Pass:** Zero errors, warnings acceptable. **Fail:** Note the error type, fix the offending JSON-LD block.

### 5. Schema types coverage
**Check:** Expected types are still present in source.
```bash
grep -rh '"@type"' src/routes --include="*.svelte" | grep -oE '"@type":"[A-Za-z]+"' | sort -u
```
**Pass:** Includes Organization, WebSite, Dataset, BreadcrumbList, Place, VideoObject, ImageObject, FAQPage, HowTo, Article, Blog, TechArticle, WebPage, SpeakableSpecification, Person. **Fail:** A type missing → check git log for the offending refactor.

### 6. Canonical hostname consistency
**Check:** No legacy hostnames leaked back in.
```bash
grep -rE "molecool\.my\.id|streetside\.molecool" src/ static/ 2>/dev/null
```
**Pass:** Zero matches (everything points to streetside.mugnimaestra.dev). **Fail:** Replace immediately — split-canonical signals confuse AI crawlers.

### 7. OG / Twitter coverage
**Check:** Every top-level route has og:title, og:description, og:image, twitter:card.
**Method:** Manual. Visit each route in browser, view-source, search for the four meta tags.
**Routes to spot-check:** /, /about, /privacy, /data-sources, /faq, /how-it-works, /api, /neighborhoods, /dispatch, /camera/{id}, /map, /nearby
**Pass:** All four present on every route. **Fail:** Add missing tags.

### 8. Image proxy health
**Check:** The persistent image URL returns a real image.
```bash
curl -I https://streetside.mugnimaestra.dev/img-cache/{any-camera-id}/preview.jpg
```
**Pass:** `200 OK` with `cache-control: public, max-age=...` headers. **Fail:** Check `src/routes/img-cache/[id]/preview.jpg/+server.ts` — upstream `image1` URL might have changed schema.

### 9. Build & check
**Check:** No new errors beyond the known baseline.
```bash
npm run build && npm run check
```
**Pass:** Build succeeds. `check` reports the 1 pre-existing mapbox typing error and 1 pre-existing `state_referenced_locally` warning, nothing new. **Fail:** Investigate any new errors before next deploy.

### 10. AI search visibility spot-check
**Check:** We still appear in AI-generated answers.
**Manual queries to run in ChatGPT, Claude, Perplexity, and Gemini:**
- "live CCTV cameras in Jakarta"
- "Streetside Jakarta"
- "Jakarta Pusat traffic camera"
- "how to watch Jakarta street cameras online"

**Record per platform:**
- Cited us with a link? (best)
- Mentioned us by name without link? (medium)
- Paraphrased our content without attribution? (concerning — reinforce schema/speakable)
- Didn't appear at all? (escalate)

**Pass:** Cited or mentioned by ≥2 of 4 platforms. **Fail:** Trigger quarterly deeper review.

## Quarterly Deeper Review

- Re-run full GEO audit via `/geo` skill against the live site
- Compare composite score to previous quarter; investigate any drop >5 points
- Update `static/llms.txt` with any new sections, posts, or content categories
- Audit content E-E-A-T signals on `/about` (author bio, dates, credentials)
- Publish at least 1 new `/dispatch` post per quarter (freshness signal for AI crawlers)
- Review `GEO-AUDIT-REPORT.md` and update if new categories emerged in the audit framework

## Red Flags — Escalate Immediately

- `robots.txt` accidentally blocking AI crawlers (check after every infra/header change)
- Schema validator showing breaking changes (often = schema.org spec update; patch the JSON-LD)
- Sitemap dropping below expected URL count (likely missing route registration)
- Build failing on main branch (blocks deploys, blocks corrections)
- Composite GEO score dropping >10 points quarter-over-quarter
- Any AI platform that previously cited us stopping for 2 consecutive monthly checks
- Canonical hostname split (multiple hostnames serving same content without proper canonical tags)

## Reference Links

### Internal
- Audit report: `/GEO-AUDIT-REPORT.md`
- Tier 1 execution log: `/plan-exec/streetside-geo-tier1/todo.md`
- Tier 2+3 execution log: `/plan-exec/streetside-geo-tier23/`
- Robots: `/static/robots.txt`
- LLMs.txt: `/static/llms.txt`
- Sitemap source: `/src/routes/sitemap.xml/+server.ts`

### External validators
- Schema validator: https://validator.schema.org/
- Rich Results Test: https://search.google.com/test/rich-results
- llms.txt spec: https://llmstxt.org/

### Canonical
- Production hostname: https://streetside.mugnimaestra.dev
- Owner: Mugni Maestra (https://mugnimaestra.dev)

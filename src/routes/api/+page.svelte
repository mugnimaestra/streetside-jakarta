<script lang="ts">
	import Kicker from '$lib/components/Kicker.svelte';
	import Rule from '$lib/components/Rule.svelte';
	import Byline from '$lib/components/Byline.svelte';
	import BreadcrumbNav from '$lib/components/BreadcrumbNav.svelte';
	import { formatLastUpdated } from '$lib/utils/dateModified';

	const DATE_MODIFIED = '2026-04-28';

	const breadcrumbs = [
		{ name: 'Streetside', href: '/' },
		{ name: 'API' }
	];

	const breadcrumbJsonLd = {
		'@context': 'https://schema.org',
		'@type': 'BreadcrumbList',
		itemListElement: [
			{
				'@type': 'ListItem',
				position: 1,
				name: 'Streetside',
				item: 'https://streetside.mugnimaestra.dev/'
			},
			{
				'@type': 'ListItem',
				position: 2,
				name: 'API',
				item: 'https://streetside.mugnimaestra.dev/api'
			}
		]
	};

	const techArticleJsonLd = {
		'@context': 'https://schema.org',
		'@type': 'TechArticle',
		headline: 'Streetside Jakarta Public API',
		description:
			'Read-only JSON API for the Streetside Jakarta CCTV camera directory. List endpoint and per-camera detail endpoint, edge-cached, no authentication required.',
		author: { '@id': 'https://streetside.mugnimaestra.dev/#person-mugnihadi' },
		datePublished: '2026-04-28',
		dateModified: DATE_MODIFIED,
		proficiencyLevel: 'Beginner',
		url: 'https://streetside.mugnimaestra.dev/api'
	};

	const speakableJsonLd = {
		'@context': 'https://schema.org',
		'@type': 'WebPage',
		'@id': 'https://streetside.mugnimaestra.dev/api#page',
		url: 'https://streetside.mugnimaestra.dev/api',
		name: 'API — Streetside Jakarta',
		dateModified: DATE_MODIFIED,
		datePublished: DATE_MODIFIED,
		speakable: {
			'@type': 'SpeakableSpecification',
			cssSelector: ['#api-summary', 'h1']
		}
	};

	const codeBlock = 'bg-ink text-paper p-4 font-mono text-xs overflow-x-auto';
</script>

<svelte:head>
	<title>API — Streetside Jakarta</title>
	<meta
		name="description"
		content="Public read-only JSON API for the Streetside Jakarta CCTV camera directory. No authentication, edge-cached, free for non-commercial use."
	/>
	<link rel="canonical" href="https://streetside.mugnimaestra.dev/api" />
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://streetside.mugnimaestra.dev/api" />
	<meta property="og:title" content="API — Streetside Jakarta" />
	<meta
		property="og:description"
		content="Public read-only JSON API for the Streetside Jakarta CCTV camera directory."
	/>
	<meta property="og:site_name" content="Streetside Jakarta" />
	<meta property="og:locale" content="en_GB" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="API — Streetside Jakarta" />
	<meta
		name="twitter:description"
		content="Read-only. JSON. No auth. Built for tinkerers."
	/>
	{@html `<script type="application/ld+json">${JSON.stringify(breadcrumbJsonLd)}</script>`}
	{@html `<script type="application/ld+json">${JSON.stringify(techArticleJsonLd)}</script>`}
	{@html `<script type="application/ld+json">${JSON.stringify(speakableJsonLd)}</script>`}
</svelte:head>

<main class="mx-auto max-w-3xl px-5 py-12 md:py-16">
	<BreadcrumbNav items={breadcrumbs} class="mb-6" />

	<header>
		<Kicker>Developer Notes</Kicker>
		<h1 class="headline mt-3 text-5xl md:text-6xl">Public API.</h1>
		<div class="mt-4">
			<Byline author="Streetside Editorial" date={DATE_MODIFIED} />
		</div>
	</header>

	<p
		id="api-summary"
		class="speakable font-body text-ink-soft mt-6 max-w-3xl text-lg leading-relaxed"
	>
		<strong class="text-ink">In brief:</strong> Streetside Jakarta exposes a small read-only JSON API
		at <code class="font-mono text-base">/api/cameras</code> returning the full active camera catalogue
		with id, name, neighbourhood, coordinates, and HLS stream URL per entry. The endpoint is edge-cached
		behind Cloudflare and intended for hobby projects, research, and civic mapping. No authentication
		is required; attribution to Streetside Jakarta and DKI Jakarta is requested.
	</p>

	<Rule kind="thick" class="my-8" />

	<article>
		<p class="dropcap text-ink mt-4 text-base leading-relaxed">
			The same JSON the Streetside front-end consumes is yours to consume too. There is no API key, no signup, no quota dashboard, no OAuth dance — just two endpoints that return the camera catalogue and per-camera detail. The data is edge-cached for sixty seconds at our Cloudflare boundary, so even an inefficient client will not meaningfully tax the upstream. Two requests, please: rate-limit yourself to roughly one request per second, and if you publish anything built on this data, attribute back to <em>Streetside Jakarta</em> with a link. That is the entire contract. Build a dashboard, a Telegram bot, a research notebook, a screensaver — whatever pleases you. The endpoints are documented below in the order you will probably need them.
		</p>

		<Rule kind="thin" class="my-8" />

		<section>
			<h2 class="font-display mt-2 text-3xl text-ink md:text-4xl">GET /api/cameras</h2>

			<p class="kicker text-ink-faded mt-4">Request</p>
			<pre class={`mt-2 ${codeBlock}`}><code>GET /api/cameras
Accept: application/json</code></pre>

			<p class="text-ink mt-4 text-base leading-relaxed">
				Returns the full active camera catalogue as a JSON array under the <code class="font-mono text-sm">cameras</code> key. Cameras without coordinates and disabled cameras are filtered out at the edge before you ever see them. Field shapes mirror the upstream Molecool API verbatim, with the exception of latitude and longitude which may arrive as either numbers or numeric strings — coerce defensively.
			</p>

			<p class="kicker text-ink-faded mt-4">Response shape</p>
			<pre class={`mt-2 ${codeBlock}`}><code>{`{
  "cameras": [
    {
      "id": 1234,
      "cctv_name": "Bundaran HI",
      "city_name": "Jakarta Pusat",
      "district_name": "Menteng",
      "subdistrict_name": "Gondangdia",
      "latitude": -6.1944,
      "longitude": 106.8229,
      "address": "Jl. M.H. Thamrin, Bundaran HI"
    }
  ]
}`}</code></pre>

			<p class="text-ink mt-4 text-base leading-relaxed">
				The response carries <code class="font-mono text-sm">Cache-Control: public, max-age=60</code> and an <code class="font-mono text-sm">X-Cache</code> header of either <code class="font-mono text-sm">KV-HIT</code> or <code class="font-mono text-sm">MISS</code>. The catalogue refresh cadence is sixty seconds; polling more often than that will simply hit the same cached payload.
			</p>
		</section>

		<Rule kind="thin" class="my-8" />

		<section>
			<h2 class="font-display mt-2 text-3xl text-ink md:text-4xl">GET /api/cameras/[id]</h2>

			<p class="kicker text-ink-faded mt-4">Request</p>
			<pre class={`mt-2 ${codeBlock}`}><code>GET /api/cameras/1234
Accept: application/json</code></pre>

			<p class="text-ink mt-4 text-base leading-relaxed">
				Returns the detail record for a single camera, including the live HLS playlist URL and the most recent still image. The <code class="font-mono text-sm">id</code> URL parameter is a string in the path but corresponds to the numeric <code class="font-mono text-sm">id</code> field from the list endpoint. Unknown ids return <code class="font-mono text-sm">404</code>; upstream failures return <code class="font-mono text-sm">502</code>.
			</p>

			<p class="kicker text-ink-faded mt-4">Response shape</p>
			<pre class={`mt-2 ${codeBlock}`}><code>{`{
  "camera": {
    "id": 1234,
    "cctv_name": "Bundaran HI",
    "city_name": "Jakarta Pusat",
    "district_name": "Menteng",
    "subdistrict_name": "Gondangdia",
    "latitude": -6.1944,
    "longitude": 106.8229,
    "address": "Jl. M.H. Thamrin, Bundaran HI",
    "image1": "https://.../snapshot.jpg",
    "hls": "https://.../stream.m3u8",
    "description": "Traffic camera at Bundaran HI roundabout."
  }
}`}</code></pre>

			<p class="text-ink mt-4 text-base leading-relaxed">
				Detail responses are also cached for sixty seconds at the edge. Note that <code class="font-mono text-sm">image1</code> is a short-lived signed URL from the upstream — typically valid for about an hour — so do not bookmark it. The <code class="font-mono text-sm">hls</code> URL points at our <code class="font-mono text-sm">/stream/[...path]</code> proxy and stays valid as long as the camera remains in the index.
			</p>
		</section>

		<Rule kind="thin" class="my-8" />

		<section>
			<h2 class="font-display mt-2 text-3xl text-ink md:text-4xl">Terms</h2>

			<ul class="text-ink mt-4 ml-5 list-disc space-y-2 text-base leading-relaxed">
				<li>Free for non-commercial use. Commercial use requires a quick email first.</li>
				<li>Attribute as <strong>"Streetside Jakarta"</strong> with a link back to <a href="/" class="text-vermilion underline-offset-2 hover:underline">streetside.mugnimaestra.dev</a>.</li>
				<li>Don't hammer the endpoints — at least one second between requests is plenty, and the catalogue itself only changes every sixty seconds.</li>
				<li>Underlying CCTV feeds are sourced from the DKI Jakarta provincial government. See <a href="/data-sources" class="text-vermilion underline-offset-2 hover:underline">data sources</a> for the full provenance, refresh cadence, and licence.</li>
			</ul>
		</section>
	</article>

	<Rule kind="thick" class="mt-12" />

	<footer class="mt-6">
		<Byline author="Streetside Editorial" date={DATE_MODIFIED} />
		<p class="kicker mt-4 text-ink-soft">
			Last updated: {formatLastUpdated(DATE_MODIFIED)}
		</p>
	</footer>
</main>

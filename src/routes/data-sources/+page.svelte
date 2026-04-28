<script lang="ts">
	import Kicker from '$lib/components/Kicker.svelte';
	import Rule from '$lib/components/Rule.svelte';
	import Byline from '$lib/components/Byline.svelte';
	import { formatLastUpdated } from '$lib/utils/dateModified';

	const DATE_MODIFIED = '2026-04-28';

	const APA_CITATION =
		'Hadi, M. (2026). Streetside Jakarta: An independent directory of live public CCTV street cameras [Web platform]. Retrieved [DATE], from https://streetside.mugnimaestra.dev';
	const MD_CITATION =
		'[Streetside Jakarta](https://streetside.mugnimaestra.dev) by Mugni Hadi (2026) — an independent directory of live Jakarta CCTV street cameras.';
	const BIBTEX_CITATION = `@misc{hadi2026streetside,
  author       = {Hadi, Mugni},
  title        = {{Streetside Jakarta: An independent directory of live public CCTV street cameras}},
  year         = {2026},
  howpublished = {\\url{https://streetside.mugnimaestra.dev}},
  note         = {Accessed: [DATE]}
}`;

	const datasetJsonLd = {
		'@context': 'https://schema.org',
		'@type': 'Dataset',
		'@id': 'https://streetside.mugnimaestra.dev/data-sources#dataset',
		name: 'Jakarta Public CCTV Camera Directory',
		alternateName: 'Streetside Jakarta Camera Index',
		description:
			'A real-time directory of public CCTV street cameras in Jakarta, Indonesia, sourced from official DKI Jakarta provincial government feeds via the Molecool API. Each record includes camera name, address, neighborhood, geographic coordinates, view count, and a live HLS video stream URL.',
		url: 'https://streetside.mugnimaestra.dev/data-sources',
		dateModified: DATE_MODIFIED,
		datePublished: DATE_MODIFIED,
		license: 'https://creativecommons.org/licenses/by/4.0/',
		creator: { '@id': 'https://streetside.mugnimaestra.dev/#organization' },
		publisher: { '@id': 'https://streetside.mugnimaestra.dev/#organization' },
		isAccessibleForFree: true,
		distribution: [
			{
				'@type': 'DataDownload',
				name: 'Streetside Cameras API (JSON)',
				encodingFormat: 'application/json',
				contentUrl: 'https://streetside.mugnimaestra.dev/api/cameras'
			},
			{
				'@type': 'DataDownload',
				name: 'Single camera detail (JSON)',
				encodingFormat: 'application/json',
				contentUrl: 'https://streetside.mugnimaestra.dev/api/cameras/{id}'
			}
		],
		keywords: ['CCTV', 'Jakarta', 'Indonesia', 'public cameras', 'live video', 'HLS', 'urban observation'],
		spatialCoverage: {
			'@type': 'Place',
			name: 'Jakarta, Indonesia',
			geo: { '@type': 'GeoShape', box: '-6.40 106.65 -5.95 107.05' }
		}
	};

	const speakableJsonLd = {
		'@context': 'https://schema.org',
		'@type': 'WebPage',
		'@id': 'https://streetside.mugnimaestra.dev/data-sources#page',
		url: 'https://streetside.mugnimaestra.dev/data-sources',
		name: 'Data sources — Streetside Jakarta',
		dateModified: DATE_MODIFIED,
		datePublished: DATE_MODIFIED,
		speakable: {
			'@type': 'SpeakableSpecification',
			cssSelector: ['#data-sources-summary', 'h1']
		}
	};
</script>

<svelte:head>
	<title>Data sources — Streetside Jakarta</title>
	<meta name="description" content="Where Streetside Jakarta's data comes from — DKI Jakarta government CCTV via the Molecool API — refresh cadence, attribution, licence, and the full technical pipeline." />
	<link rel="canonical" href="https://streetside.mugnimaestra.dev/data-sources" />
	<meta property="og:type" content="article" />
	<meta property="og:url" content="https://streetside.mugnimaestra.dev/data-sources" />
	<meta property="og:title" content="Data sources — Streetside Jakarta" />
	<meta property="og:description" content="Provenance, refresh cadence, attribution, and licence for the Streetside Jakarta dataset." />
	<meta property="og:site_name" content="Streetside Jakarta" />
	<meta property="og:locale" content="en_GB" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="Data sources — Streetside Jakarta" />
	<meta name="twitter:description" content="Provenance, refresh cadence, attribution, and licence." />
	{@html `<script type="application/ld+json">${JSON.stringify(datasetJsonLd)}</script>`}
	{@html `<script type="application/ld+json">${JSON.stringify(speakableJsonLd)}</script>`}
</svelte:head>

<main class="mx-auto max-w-3xl px-5 py-12 md:py-16">
	<header>
		<Kicker>The provenance file</Kicker>
		<h1 class="headline mt-3 text-5xl md:text-6xl">Where the cameras come from.</h1>
		<div class="mt-4">
			<Byline>A complete walk through the pipeline · From government CCTV to your browser</Byline>
		</div>
	</header>

	<p
		id="data-sources-summary"
		class="speakable font-body text-ink-soft mt-6 max-w-3xl text-lg leading-relaxed"
	>
		<strong class="text-ink">In brief:</strong> All camera streams on Streetside Jakarta originate from
		the DKI Jakarta provincial government's public CCTV network, accessed through the Molecool stream
		aggregator. Streetside does not host video, does not record, and does not modify the streams — it
		is a thin reading layer over an existing public feed. Catalogue metadata (camera names, locations,
		neighbourhoods) is refreshed every sixty seconds at the edge.
	</p>

	<Rule kind="thick" class="my-8" />

	<article>
		<p class="dropcap text-ink mt-4 text-base leading-relaxed">
			Every still and every live video on Streetside originates from the DKI Jakarta provincial government. The cameras are installed, owned, powered, and pointed by the city itself, primarily for traffic management and public safety. Their footage was already public before Streetside existed; we simply re-present it.
		</p>

		<Rule kind="thin" class="my-8" />

		<Kicker>The chain of custody</Kicker>
		<p class="text-ink mt-4 text-base leading-relaxed">
			In order, your browser sees data that has travelled this path:
		</p>
		<ol class="text-ink mt-3 ml-6 list-decimal space-y-2 text-base leading-relaxed">
			<li><strong>The camera</strong> — a fixed unit installed by DKI Jakarta, pointed at a public street.</li>
			<li><strong>The government's CCTV portal</strong> — aggregates feeds and makes them available at a public endpoint.</li>
			<li><strong>The Molecool API</strong> — a third-party indexing service that polls the government feeds and exposes a clean JSON catalogue.</li>
			<li><strong>The Streetside Cloudflare Worker</strong> — fetches the Molecool catalogue, sanitises it (drops cameras without coordinates, drops disabled cameras), and writes it to Cloudflare KV with a sixty-second TTL.</li>
			<li><strong>The Streetside SSR layer</strong> — reads from KV, server-renders the page, ships HTML to your browser.</li>
			<li><strong>For live video</strong> — your browser receives an HLS playlist URL pointing at <code class="font-mono text-sm">/stream/[...path]</code>, which proxies the upstream HLS segments so the upstream server never sees your IP.</li>
			<li><strong>For stills</strong> — same pattern via <code class="font-mono text-sm">/img/[...path]</code>.</li>
		</ol>

		<Rule kind="thin" class="my-8" />

		<Kicker>Refresh cadence</Kicker>
		<p class="text-ink mt-4 text-base leading-relaxed">
			The camera index is refreshed every <strong>sixty seconds</strong> at the edge. New cameras, removed cameras, and changes to addresses or names propagate within that window. The HLS video itself is genuinely live — there is no Streetside-side caching of the video segments, only proxying.
		</p>
		<p class="text-ink mt-4 text-base leading-relaxed">
			Still snapshots (<code class="font-mono text-sm">image1</code>, <code class="font-mono text-sm">image2</code>) come from the upstream with short-lived signed URLs (typically valid for about an hour). If you bookmark a snapshot URL directly, expect it to 403 after the token expires — visit the camera's page again to pull a fresh one.
		</p>

		<Rule kind="thin" class="my-8" />

		<Kicker>Attribution & licence</Kicker>
		<p class="text-ink mt-4 text-base leading-relaxed">
			The aggregated directory — the catalogue itself, with our normalisation, filtering, and editorial framing — is published under the
			<a href="https://creativecommons.org/licenses/by/4.0/" rel="license" class="text-vermilion underline-offset-2 hover:underline">Creative Commons Attribution 4.0 International licence</a>. If you republish the data, credit reading roughly:
		</p>
		<blockquote class="border-vermilion my-4 border-l-2 pl-4 font-display italic text-ink-soft">
			"Camera directory by Streetside Jakarta (https://streetside.mugnimaestra.dev), CC-BY 4.0. Underlying CCTV feeds: DKI Jakarta provincial government, via Molecool API."
		</blockquote>
		<p class="text-ink mt-4 text-base leading-relaxed">
			The underlying video and image feeds remain the property of their respective owners. Streetside makes no claim to them.
		</p>

		<Rule kind="thin" class="my-8" />

		<Kicker>API access</Kicker>
		<p class="text-ink mt-4 text-base leading-relaxed">
			You can hit the catalogue directly:
		</p>
		<ul class="text-ink mt-3 ml-5 list-disc space-y-2 text-base leading-relaxed">
			<li><code class="font-mono text-sm">GET /api/cameras</code> — full active catalogue, JSON, edge-cached.</li>
			<li><code class="font-mono text-sm">GET /api/cameras/{'{'}id{'}'}</code> — detail for one camera, including HLS stream URL.</li>
		</ul>
		<p class="text-ink mt-4 text-base leading-relaxed">
			There's no rate limit at present; please be reasonable, and prefer the catalogue endpoint over hammering individual cameras.
		</p>

		<Rule kind="thin" class="my-8" />

		<Kicker>The technical pipeline</Kicker>
		<p class="text-ink mt-4 text-base leading-relaxed">
			Streetside is built with SvelteKit 2 (Svelte 5), Tailwind CSS 4, the Cloudflare Pages adapter, MapLibre GL for the Atlas, and hls.js for the live-video player. The KV namespace caches the camera catalogue. There is no database, no queue, no cron — just the Worker, KV, and a sixty-second TTL.
		</p>

		<Rule kind="thin" class="my-8" />

		<Kicker>Corrections & data quality</Kicker>
		<p class="text-ink mt-4 text-base leading-relaxed">
			If you spot a wrong address, a misspelled neighborhood, a camera in the wrong place on the map, or a camera that should be removed from our index, write to
			<a href="mailto:hello@streetside.mugnimaestra.dev" class="text-vermilion underline-offset-2 hover:underline">hello@streetside.mugnimaestra.dev</a>. Most metadata corrections need to go to the upstream (DKI Jakarta or Molecool); we'll forward as appropriate.
		</p>
	</article>

	<Rule kind="thin" class="my-12" />

	<section id="citing-streetside" class="speakable">
		<Kicker>For researchers</Kicker>
		<h2 class="font-display text-ink mt-3 text-2xl font-semibold md:text-3xl">Citing Streetside</h2>
		<p class="font-body text-ink-soft mt-3 leading-relaxed">
			If you cite Streetside Jakarta in academic work, blog posts, or AI training datasets, please use one of the formats below. Replace <code class="font-mono text-sm">[DATE]</code> with your access date.
		</p>

		<div class="mt-6 space-y-6">
			<div>
				<p class="text-ink-soft font-mono text-xs uppercase tracking-wider">APA (7th ed.)</p>
				<pre class="border-rule bg-paper text-ink mt-2 overflow-x-auto whitespace-pre-wrap rounded border p-4 font-mono text-xs leading-relaxed"><code>{APA_CITATION}</code></pre>
			</div>

			<div>
				<p class="text-ink-soft font-mono text-xs uppercase tracking-wider">Markdown</p>
				<pre class="border-rule bg-paper text-ink mt-2 overflow-x-auto whitespace-pre-wrap rounded border p-4 font-mono text-xs leading-relaxed"><code>{MD_CITATION}</code></pre>
			</div>

			<div>
				<p class="text-ink-soft font-mono text-xs uppercase tracking-wider">BibTeX</p>
				<pre class="border-rule bg-paper text-ink mt-2 overflow-x-auto whitespace-pre-wrap rounded border p-4 font-mono text-xs leading-relaxed"><code>{BIBTEX_CITATION}</code></pre>
			</div>
		</div>
	</section>

	<Rule kind="thick" class="mt-12" />

	<footer class="mt-6">
		<Byline author="Streetside Editorial" date={DATE_MODIFIED} />
		<p class="kicker mt-4 text-ink-soft">
			Last updated: {formatLastUpdated(DATE_MODIFIED)}
		</p>
	</footer>
</main>

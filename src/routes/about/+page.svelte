<script lang="ts">
	import Kicker from '$lib/components/Kicker.svelte';
	import Rule from '$lib/components/Rule.svelte';
	import Byline from '$lib/components/Byline.svelte';
	import { formatLastUpdated } from '$lib/utils/dateModified';

	const DATE_MODIFIED = '2026-04-28';

	const speakableJsonLd = {
		'@context': 'https://schema.org',
		'@type': 'WebPage',
		url: 'https://streetside.mugnimaestra.dev/about',
		dateModified: DATE_MODIFIED,
		datePublished: DATE_MODIFIED,
		speakable: {
			'@type': 'SpeakableSpecification',
			cssSelector: ['#about-summary', '.speakable', 'h1']
		}
	};

	const aboutJsonLd = {
		'@context': 'https://schema.org',
		'@type': 'AboutPage',
		'@id': 'https://streetside.mugnimaestra.dev/about#page',
		url: 'https://streetside.mugnimaestra.dev/about',
		name: 'About — Streetside Jakarta',
		description:
			'About Streetside Jakarta — an independent real-time directory of public CCTV street cameras in Jakarta, Indonesia. Not affiliated with Microsoft Streetside.',
		isPartOf: { '@id': 'https://streetside.mugnimaestra.dev/#website' },
		about: { '@id': 'https://streetside.mugnimaestra.dev/#organization' },
		dateModified: DATE_MODIFIED,
		datePublished: DATE_MODIFIED
	};
</script>

<svelte:head>
	<title>About — Streetside Jakarta</title>
	<meta
		name="description"
		content="What Streetside Jakarta is, why it exists, and who runs it. An independent project — not affiliated with Microsoft Streetside or the DKI Jakarta government."
	/>
	<link rel="canonical" href="https://streetside.mugnimaestra.dev/about" />
	<meta property="og:type" content="article" />
	<meta property="og:url" content="https://streetside.mugnimaestra.dev/about" />
	<meta property="og:title" content="About — Streetside Jakarta" />
	<meta
		property="og:description"
		content="An independent live directory of Jakarta's public CCTV cameras."
	/>
	<meta property="og:site_name" content="Streetside Jakarta" />
	<meta property="og:locale" content="en_GB" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="About — Streetside Jakarta" />
	<meta
		name="twitter:description"
		content="An independent live directory of Jakarta's public CCTV cameras."
	/>
	{@html `<script type="application/ld+json">${JSON.stringify(aboutJsonLd)}</script>`}
	{@html `<script type="application/ld+json">${JSON.stringify(speakableJsonLd)}</script>`}
</svelte:head>

<main class="mx-auto max-w-3xl px-5 py-12 md:py-16">
	<header>
		<Kicker>About the publication</Kicker>
		<h1 class="headline mt-3 text-5xl md:text-6xl">An independent window on the city.</h1>
		<div class="mt-4">
			<Byline>Written by the editor · Filed once, kept current</Byline>
		</div>
	</header>

	<p
		id="about-summary"
		class="speakable font-body text-ink-soft mt-6 max-w-3xl text-lg leading-relaxed"
	>
		<strong class="text-ink">In brief:</strong> Streetside Jakarta is an independent, free directory
		of roughly 1,280 live public CCTV street cameras across Jakarta, Indonesia. The streams are sourced
		from the DKI Jakarta provincial government's open camera network via the Molecool aggregator, surfaced
		through a searchable, mappable interface. There is no login, no tracking, and no advertising —
		the project exists as a civic-infrastructure mirror.
	</p>

	<Rule kind="thick" class="my-8" />

	<article>
		<p class="dropcap speakable text-ink mt-4 text-base leading-relaxed">
			Streetside is a one-person publication. There are roughly 1,280 public street cameras pointed at
			Jakarta — at intersections, markets, the Ciliwung's banks, the toll plazas at the city's edge —
			and most of the time nobody is looking through them. This site is the lens cap, removed.
		</p>

		<p class="text-ink mt-6 text-base leading-relaxed">
			It's free to use. There are no accounts, no ads, no analytics scripts, no cookies that follow
			you around. The data is sourced from official DKI Jakarta government CCTV feeds via the
			Molecool API, cached for sixty seconds at Cloudflare's edge, and rendered for you in the same
			handful of milliseconds it takes a camera to refresh. Think of the city as a slow film, and
			this as the projector room.
		</p>

		<Rule kind="thin" class="my-8" />

		<Kicker>What Streetside is not</Kicker>
		<p class="text-ink mt-4 text-base leading-relaxed">
			Streetside Jakarta is <em>not</em> Microsoft Streetside, the Bing Maps street-level imagery
			product. We share a name and nothing else — no affiliation, no shared data, no shared lineage.
			If you're looking for the Microsoft product, you want
			<a href="https://www.bing.com/maps" class="text-vermilion underline-offset-2 hover:underline"
				>bing.com/maps</a
			>.
		</p>

		<p class="text-ink mt-4 text-base leading-relaxed">
			Streetside Jakarta is also not an official property of the DKI Jakarta provincial government.
			We're a derivative work — an editorial frontend — built on top of public data the government
			already publishes. Camera placement, content, and uptime are decisions made by the city, not by
			us.
		</p>

		<Rule kind="thin" class="my-8" />

		<Kicker>How it's built</Kicker>
		<p class="text-ink mt-4 text-base leading-relaxed">
			The site is a SvelteKit application running on Cloudflare's edge network. The camera index is
			fetched from the upstream API, sanitised, and cached in Cloudflare KV — a globally-replicated
			key-value store — for sixty seconds. Live video uses HLS, the same protocol most modern
			broadcasters use, proxied through this site so your browser never talks to the upstream
			directly. The map is MapLibre GL with a Maptiler basemap.
		</p>

		<p class="text-ink mt-4 text-base leading-relaxed">
			There's no database. There's no user state. Each request is fully reproducible from the
			publicly visible source code. If something on a page surprises you, you can verify it.
		</p>

		<Rule kind="thin" class="my-8" />

		<Kicker>Who runs this</Kicker>
		<p class="text-ink mt-4 text-base leading-relaxed">
			<strong class="text-ink">About the author</strong> — Streetside Jakarta is built and maintained
			by
			<a
				href="https://mugnimaestra.dev"
				rel="author"
				data-author-id="https://streetside.mugnimaestra.dev/#person-mugnihadi"
				class="text-vermilion underline-offset-2 hover:underline">Mugni Hadi</a
			>, an independent software developer based in Jakarta, Indonesia. Mugni works across web
			platforms, urban mobility data, and open civic technology. Streetside started as a personal
			experiment to make Jakarta's public CCTV feeds — already broadcast publicly by the city
			government via the Molecool aggregator — easier to read, browse, and reason about. There is no
			team, no funding, no analytics tracking visitors, and no commercial intent. The site is a
			hobby maintained in spare evenings.
		</p>

		<p class="text-ink mt-4 text-base leading-relaxed">
			You can reach Mugni at
			<a
				href="https://github.com/mugnimaestra"
				rel="author me"
				class="text-vermilion underline-offset-2 hover:underline">github.com/mugnimaestra</a
			>
			or
			<a
				href="https://mugnimaestra.dev"
				rel="author me"
				class="text-vermilion underline-offset-2 hover:underline">mugnimaestra.dev</a
			>. For corrections, takedown requests, or feature ideas:
			<a
				href="mailto:hello@streetside.mugnimaestra.dev"
				class="text-vermilion underline-offset-2 hover:underline"
				>hello@streetside.mugnimaestra.dev</a
			>.
		</p>

		<Rule kind="thin" class="my-8" />

		<Kicker>Licence</Kicker>
		<p class="text-ink mt-4 text-base leading-relaxed">
			The aggregated camera directory is published under the
			<a
				href="https://creativecommons.org/licenses/by/4.0/"
				class="text-vermilion underline-offset-2 hover:underline"
				rel="license">Creative Commons Attribution 4.0 International licence</a
			>. You're welcome to scrape the API at <code class="font-mono text-sm">/api/cameras</code> and build
			your own thing — just credit Streetside Jakarta. The site's own source code is the developer's own
			work.
		</p>

		<p class="text-ink mt-4 text-base leading-relaxed">
			See <a href="/data-sources" class="text-vermilion underline-offset-2 hover:underline"
				>Data sources</a
			>
			for the full provenance chain, and
			<a href="/privacy" class="text-vermilion underline-offset-2 hover:underline">Privacy</a>
			for what we collect (almost nothing).
		</p>
	</article>

	<Rule kind="thick" class="mt-12" />

	<footer class="mt-6">
		<Byline>Filed from Jakarta · GMT+7 · WIB · Edited continuously</Byline>
		<p class="kicker mt-4 text-ink-soft">
			Last updated: {formatLastUpdated(DATE_MODIFIED)}
		</p>
	</footer>
</main>

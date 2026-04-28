<script lang="ts">
	import Kicker from '$lib/components/Kicker.svelte';
	import Rule from '$lib/components/Rule.svelte';
	import Byline from '$lib/components/Byline.svelte';
	import { formatLastUpdated } from '$lib/utils/dateModified';

	const DATE_MODIFIED = '2026-04-28';
	const SITE = 'https://streetside.mugnimaestra.dev';

	interface ChangeEntry {
		date: string; // YYYY-MM-DD
		headline: string;
		body: string;
	}

	const ENTRIES: ChangeEntry[] = [
		{
			date: '2026-04-28',
			headline: 'GEO Tier 4: author identity, OG card, editorial lede',
			body: 'Added a canonical Person entity (Mugni Hadi) referenced across all article and dataset schemas. Shipped a 1200×630 social preview card. Introduced an editorial summary above the homepage camera grid for citation by AI search engines. Self-hosted Google Fonts. Added explicit AI-crawler welcomes to robots.txt and Cache-Control headers to static assets.'
		},
		{
			date: '2026-04-26',
			headline: 'GEO Tier 3: schema unification + speakable',
			body: 'Reorganised JSON-LD into a layout-level @graph so Organization, Person, WebSite, and Place entities are defined once and referenced everywhere via @id. Added speakable specifications to the homepage hero and key answer paragraphs.'
		},
		{
			date: '2026-04-24',
			headline: 'GEO Tier 2: llms.txt + dispatch/',
			body: 'Published llms.txt and llms-full.txt at the project root. Launched the /dispatch section with two field guides: "Reading Jakarta Traffic" and "Why Cameras Go Dark."'
		},
		{
			date: '2026-04-21',
			headline: 'Map page',
			body: 'Added /map as an interactive overview backed by MapLibre + PMTiles, plotting all 1,280 cameras on a single Jakarta basemap.'
		},
		{
			date: '2026-04-19',
			headline: 'Neighborhood directory',
			body: 'Added per-neighborhood pages enumerating the cameras within each Jakarta administrative area, with distance-from-centre sort.'
		},
		{
			date: '2026-04-15',
			headline: 'Initial public release',
			body: 'First deploy: a flat directory of 1,280 live Jakarta CCTV streams sourced through the Molecool aggregator, free to view, no login.'
		}
	];

	const webPageJsonLd = {
		'@context': 'https://schema.org',
		'@type': 'WebPage',
		'@id': SITE + '/changes#webpage',
		url: SITE + '/changes',
		name: 'Changes — Streetside Jakarta',
		description: 'Recent updates and feature additions to the Streetside Jakarta CCTV directory.',
		inLanguage: 'en',
		isPartOf: { '@id': SITE + '/#website' },
		publisher: { '@id': SITE + '/#organization' },
		author: { '@id': SITE + '/#person-mugnihadi' },
		dateModified: DATE_MODIFIED,
		datePublished: '2026-04-15'
	};
</script>

<svelte:head>
	<title>Changes — Streetside Jakarta</title>
	<meta
		name="description"
		content="Recent updates and feature additions to the Streetside Jakarta CCTV directory."
	/>
	<link rel="canonical" href="https://streetside.mugnimaestra.dev/changes" />
	<meta property="og:type" content="article" />
	<meta property="og:url" content="https://streetside.mugnimaestra.dev/changes" />
	<meta property="og:title" content="Changes — Streetside Jakarta" />
	<meta
		property="og:description"
		content="A running, dated log of additions and reworks to Streetside Jakarta."
	/>
	<meta property="og:site_name" content="Streetside Jakarta" />
	<meta property="og:locale" content="en_GB" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="Changes — Streetside Jakarta" />
	<meta
		name="twitter:description"
		content="A running, dated log of additions and reworks to Streetside Jakarta."
	/>
	{@html `<script type="application/ld+json">${JSON.stringify(webPageJsonLd)}</script>`}
</svelte:head>

<main class="mx-auto max-w-3xl px-5 py-12 md:py-16">
	<header>
		<Kicker>Project log</Kicker>
		<h1 class="headline mt-3 text-5xl md:text-6xl">Changes</h1>
		<div class="mt-4">
			<Byline>A running, dated log of additions and reworks · Newest first</Byline>
		</div>
	</header>

	<Rule kind="thick" class="my-8" />

	<article>
		<p class="text-ink mt-4 text-base leading-relaxed">
			This page is the unembellished record of what has shipped on Streetside Jakarta and when. It
			exists so that returning readers, citing agents, and the developer himself can verify the
			site's pace without guessing. Entries are dated in Asia/Jakarta time.
		</p>

		<Rule kind="thin" class="my-8" />

		<div class="space-y-10">
			{#each ENTRIES as entry, i (entry.date + entry.headline)}
				<section>
					<p class="kicker text-ink-soft">{entry.date}</p>
					<h2
						class="font-display text-ink mt-1 text-2xl font-semibold leading-tight md:text-3xl"
						style="font-variation-settings: 'opsz' 36, 'SOFT' 30;"
					>
						{entry.headline}
					</h2>
					<p class="text-ink mt-3 text-base leading-relaxed">{entry.body}</p>
					{#if i < ENTRIES.length - 1}
						<Rule kind="thin" class="mt-10" />
					{/if}
				</section>
			{/each}
		</div>
	</article>

	<Rule kind="thick" class="mt-12" />

	<footer class="mt-6">
		<Byline>Filed from Jakarta · GMT+7 · WIB · Edited continuously</Byline>
		<p class="kicker text-ink-soft mt-4">
			Last updated: {formatLastUpdated(DATE_MODIFIED)}
		</p>
	</footer>
</main>

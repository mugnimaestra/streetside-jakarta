<script lang="ts">
	import Kicker from '$lib/components/Kicker.svelte';
	import Rule from '$lib/components/Rule.svelte';
	import Byline from '$lib/components/Byline.svelte';
	import BreadcrumbNav from '$lib/components/BreadcrumbNav.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	const total = $derived(data.neighborhoods.reduce((s, n) => s + n.count, 0));

	const SITE = 'https://streetside.mugnimaestra.dev';
	const PAGE_URL = `${SITE}/neighborhoods`;
	const TITLE = 'Neighborhoods — Streetside Jakarta';
	const DESC =
		"A coverage map of Jakarta's public CCTV cameras, sorted by neighborhood. Eight districts, one continuous live transmission.";
	const OG_IMAGE = `${SITE}/favicon.png`;

	const breadcrumbJsonLd = {
		'@context': 'https://schema.org',
		'@type': 'BreadcrumbList',
		itemListElement: [
			{ '@type': 'ListItem', position: 1, name: 'Streetside', item: SITE },
			{ '@type': 'ListItem', position: 2, name: 'Neighborhoods', item: PAGE_URL }
		]
	};

	const itemListJsonLd = $derived({
		'@context': 'https://schema.org',
		'@type': 'ItemList',
		'@id': `${PAGE_URL}/#neighborhood-list`,
		name: 'Jakarta neighborhoods with CCTV camera coverage',
		description:
			'Browse Jakarta neighborhoods to find live public CCTV street cameras. ' +
			data.neighborhoods.length +
			' districts, ' +
			total.toLocaleString('en-GB') +
			' cameras in total.',
		numberOfItems: data.neighborhoods.length,
		itemListOrder: 'https://schema.org/ItemListOrderDescending',
		mainEntityOfPage: PAGE_URL,
		itemListElement: data.neighborhoods.map((n, i) => ({
			'@type': 'ListItem',
			position: i + 1,
			name: n.name,
			url: `${SITE}/neighborhoods/${n.slug}`
		}))
	});
</script>

<svelte:head>
	<title>{TITLE}</title>
	<meta name="description" content={DESC} />
	<link rel="canonical" href={PAGE_URL} />
	<meta property="og:type" content="website" />
	<meta property="og:url" content={PAGE_URL} />
	<meta property="og:title" content={TITLE} />
	<meta property="og:description" content={DESC} />
	<meta property="og:image" content={OG_IMAGE} />
	<meta property="og:site_name" content="Streetside Jakarta" />
	<meta property="og:locale" content="en_GB" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={TITLE} />
	<meta name="twitter:description" content={DESC} />
	<meta name="twitter:image" content={OG_IMAGE} />
	{@html `<script type="application/ld+json">${JSON.stringify(breadcrumbJsonLd)}</script>`}
	{@html `<script type="application/ld+json">${JSON.stringify(itemListJsonLd)}</script>`}
</svelte:head>

<main class="mx-auto max-w-5xl px-5 py-12 md:py-16">
	<BreadcrumbNav
		items={[{ name: 'Streetside', href: '/' }, { name: 'Neighborhoods' }]}
		class="mb-6"
	/>

	<header class="max-w-3xl">
		<Kicker>Coverage Map</Kicker>
		<h1 class="headline mt-3 text-4xl md:text-6xl">
			Eight Jakarta neighborhoods, in continuous transmission.
		</h1>
		<div class="mt-4">
			<Byline>{total.toLocaleString('en-GB')} cameras across {data.neighborhoods.length} districts · Filed continuously</Byline>
		</div>
	</header>

	<Rule kind="thick" class="my-8" />

	<article class="max-w-3xl">
		<p class="dropcap text-ink mt-4 text-base leading-relaxed">
			Jakarta is a city of roughly thirty million people, depending on whose census you trust and
			where you draw the line, and the provincial government has spent the better part of a decade
			pointing cameras at it. The result is a public CCTV network — funded by the DKI Jakarta
			administration, mounted on lampposts and overpasses and the awkward corners of intersections —
			that watches the city refresh itself, second by second, in low-bandwidth HLS.
		</p>

		<p class="text-ink mt-6 text-base leading-relaxed">
			Coverage isn't even. The dense administrative core of Jakarta Pusat sees the heaviest density
			of lenses, naturally, because that's where the ministries and the presidential palace and the
			tax-paying highrises live. Jakarta Selatan — Senayan, Kemang, the embassy belt — comes a close
			second. The outer edges thin out: Kepulauan Seribu, the chain of small islands ninety
			kilometres into the Java Sea, gets a token presence; Depok, technically a separate
			municipality but functionally a Jakarta suburb, gets attention only at its border.
		</p>

		<p class="text-ink mt-4 text-base leading-relaxed">
			What you're looking at on this page is the index. Each neighborhood below has its own room in
			the publication — a list of cameras, a small map, a few notes on what the lenses are pointed
			at. Click through to a district to see what's currently transmitting. Most cameras refresh
			every few seconds. Some are dark; some are pointed at a wall; some are framing a quiet
			intersection that has been quiet for years. The city is uneven in its self-observation, and
			the directory is honest about that.
		</p>

		<p class="text-ink mt-4 text-base leading-relaxed">
			The numbers below are live — counted on each request from the same API that powers the rest
			of the site. If a camera comes online or goes dark, the count changes the next time the cache
			expires. Sixty seconds, edge-cached, no exceptions.
		</p>
	</article>

	<Rule kind="thin" class="my-10" />

	<section aria-label="Neighborhoods" class="grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2">
		{#each data.neighborhoods as n (n.slug)}
			<article class="border-rule border-t pt-5">
				<Kicker>{n.count.toLocaleString('en-GB')} {n.count === 1 ? 'camera' : 'cameras'}</Kicker>
				<h2 class="font-display mt-2 text-2xl leading-tight md:text-3xl">
					<a href="/neighborhoods/{n.slug}" class="text-ink hover:text-vermilion transition-colors">
						{n.name}
					</a>
				</h2>
				{#if n.description}
					<p class="text-ink-soft mt-3 text-base leading-relaxed">{n.description}</p>
				{/if}
				<a
					href="/neighborhoods/{n.slug}"
					class="text-vermilion font-mono mt-4 inline-block text-xs uppercase tracking-wider underline-offset-2 hover:underline"
				>
					View cameras →
				</a>
			</article>
		{/each}
	</section>

	<Rule kind="thick" class="mt-12" />

	<footer class="mt-6">
		<Byline>Filed from Jakarta · GMT+7 · WIB · Counts refresh every 60 seconds</Byline>
	</footer>
</main>

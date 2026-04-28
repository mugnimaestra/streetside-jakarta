<script lang="ts">
	import '../app.css';
	import type { PageData } from './$types';
	import type { CameraListItem } from '$lib/types/cctv';
	import Kicker from '$lib/components/Kicker.svelte';
	import LiveBadge from '$lib/components/LiveBadge.svelte';
	import Rule from '$lib/components/Rule.svelte';
	import Byline from '$lib/components/Byline.svelte';
	import { BUILD_TIME } from '$lib/utils/dateModified';

	let { data }: { data: PageData } = $props();

	let query = $state('');
	let cityFilter = $state<string | null>(null);
	let visibleCount = $state(60);
	let sentinel = $state<HTMLDivElement | null>(null);

	const cameras: CameraListItem[] = data.cameras;

	const topCities = $derived.by(() => {
		const counts = new Map<string, number>();
		for (const c of cameras) {
			if (!c.city_name) continue;
			counts.set(c.city_name, (counts.get(c.city_name) ?? 0) + 1);
		}
		return Array.from(counts.entries())
			.sort((a, b) => b[1] - a[1])
			.slice(0, 8)
			.map(([name, count]) => ({ name, count }));
	});

	const speakableJsonLd = {
		'@context': 'https://schema.org',
		'@type': 'WebPage',
		url: 'https://streetside.mugnimaestra.dev/',
		dateModified: BUILD_TIME,
		speakable: {
			'@type': 'SpeakableSpecification',
			cssSelector: ['#streetside-summary', '.speakable', 'h1']
		}
	};

	const itemListJsonLd = $derived({
		'@context': 'https://schema.org',
		'@type': 'ItemList',
		'@id': 'https://streetside.mugnimaestra.dev/#camera-list',
		name: 'Live CCTV street cameras in Jakarta',
		description:
			'Directory of ' +
			data.cameras.length.toLocaleString() +
			' public street cameras across Jakarta, Indonesia. Showing the first 30 entries; full list rendered on this page.',
		numberOfItems: data.cameras.length,
		itemListOrder: 'https://schema.org/ItemListUnordered',
		mainEntityOfPage: 'https://streetside.mugnimaestra.dev/',
		itemListElement: data.cameras.slice(0, 30).map((cam, i) => ({
			'@type': 'ListItem',
			position: i + 1,
			url: `https://streetside.mugnimaestra.dev/camera/${cam.id}`,
			name: cam.cctv_name
		}))
	});

	const datasetJsonLd = $derived({
		'@context': 'https://schema.org',
		'@type': 'Dataset',
		'@id': 'https://streetside.mugnimaestra.dev/#dataset',
		name: 'Jakarta Public CCTV Camera Directory',
		alternateName: 'Streetside Jakarta Camera Index',
		description:
			'A real-time directory of public CCTV street cameras in Jakarta, Indonesia, sourced from official DKI Jakarta government feeds. Each record includes camera name, address, neighborhood, and geographic coordinates. The directory currently contains ' +
			data.cameras.length.toLocaleString() +
			' active cameras across ' +
			topCities.length +
			' neighborhoods.',
		url: 'https://streetside.mugnimaestra.dev/',
		license: 'https://creativecommons.org/licenses/by/4.0/',
		creator: { '@id': 'https://streetside.mugnimaestra.dev/#organization' },
		publisher: { '@id': 'https://streetside.mugnimaestra.dev/#organization' },
		keywords: [
			'CCTV',
			'Jakarta',
			'Indonesia',
			'public cameras',
			'street view',
			'live video',
			'DKI Jakarta',
			'urban observation',
			'traffic monitoring'
		],
		spatialCoverage: {
			'@type': 'Place',
			name: 'Jakarta, Indonesia',
			geo: {
				'@type': 'GeoShape',
				box: '-6.40 106.65 -5.95 107.05'
			}
		},
		temporalCoverage: '2024-01-01/..',
		variableMeasured: [
			{ '@type': 'PropertyValue', name: 'Camera count', value: data.cameras.length },
			{ '@type': 'PropertyValue', name: 'Neighborhoods covered', value: topCities.length }
		],
		distribution: [
			{
				'@type': 'DataDownload',
				encodingFormat: 'application/json',
				contentUrl: 'https://streetside.mugnimaestra.dev/api/cameras'
			}
		],
		isAccessibleForFree: true,
		dateModified: BUILD_TIME
	});

	const filtered = $derived.by(() => {
		const q = query.trim().toLowerCase();
		const cf = cityFilter;
		if (!q && !cf) return cameras;
		return cameras.filter((c) => {
			if (cf && c.city_name !== cf) return false;
			if (!q) return true;
			const hay = `${c.cctv_name} ${c.city_name} ${c.address}`.toLowerCase();
			return hay.includes(q);
		});
	});

	const featured = $derived(filtered[0]);
	const rest = $derived(filtered.slice(1));
	const visible = $derived(rest.slice(0, visibleCount));

	$effect(() => {
		// reset pagination when filter changes
		filtered.length;
		visibleCount = 60;
	});

	$effect(() => {
		if (!sentinel) return;
		const el = sentinel;
		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						if (visibleCount < rest.length) {
							visibleCount = Math.min(visibleCount + 60, rest.length);
						}
					}
				}
			},
			{ rootMargin: '400px' }
		);
		observer.observe(el);
		return () => observer.disconnect();
	});

	function truncate(s: string, n: number): string {
		if (!s) return '';
		return s.length > n ? s.slice(0, n - 1) + '…' : s;
	}

	let failedImages = $state<Set<number>>(new Set());
	function markFailed(id: number) {
		failedImages = new Set(failedImages).add(id);
	}
</script>

<svelte:head>
	<title>The Index — Streetside Jakarta</title>
	<meta name="description" content="Browse 1,280 live public CCTV cameras across Jakarta. Search by neighborhood, address, or camera name. Updated continuously." />
	<link rel="canonical" href="https://streetside.mugnimaestra.dev/" />
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://streetside.mugnimaestra.dev/" />
	<meta property="og:title" content="The Index — Streetside Jakarta" />
	<meta property="og:description" content="1,280 live street cameras across Jakarta. Searchable, free, no signup." />
	<meta property="og:site_name" content="Streetside Jakarta" />
	<meta property="og:locale" content="en_GB" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="The Index — Streetside Jakarta" />
	<meta name="twitter:description" content="1,280 live street cameras across Jakarta. Searchable, free, no signup." />
	{@html `<script type="application/ld+json">${JSON.stringify(datasetJsonLd)}</script>`}
	{@html `<script type="application/ld+json">${JSON.stringify(itemListJsonLd)}</script>`}
	{@html `<script type="application/ld+json">${JSON.stringify(speakableJsonLd)}</script>`}
</svelte:head>

<main class="mx-auto max-w-7xl px-4 py-10 md:py-14">
	<!-- 1. Section header -->
	<header>
		<Kicker>The Index</Kicker>
		<h1 class="headline speakable mt-3 text-5xl md:text-6xl">
			Currently transmitting <span class="text-vermilion"
				>{filtered.length.toLocaleString()}</span
			> windows on Jakarta.
		</h1>
		<div class="mt-4">
			<Byline>
				Filed live from {topCities.length} neighborhoods · Updated continuously
			</Byline>
		</div>
	</header>

	<Rule kind="thin" class="my-8" />

	<!-- 2. Editorial lede (speakable) -->
	<section id="streetside-summary" class="speakable max-w-3xl">
		<p class="font-display text-lg leading-relaxed text-ink-soft md:text-xl">
			<strong class="font-semibold text-ink not-italic">Streetside is an independent, read-only mirror of Jakarta's public CCTV network.</strong>
			It catalogues street-camera feeds operated by Pemprov DKI Jakarta, sourced through the Molecool aggregator and re-broadcast here without authentication, tracking, or commercial intent. The directory is searchable by neighborhood, address, or distance from your location. Cards refresh every five minutes; individual streams play HLS video the moment a camera is opened. Maintained by <a href="https://mugnimaestra.dev" rel="author" class="text-vermilion underline-offset-2 hover:underline">Mugni Hadi</a> from Jakarta as a personal hobby project — not affiliated with the Jakarta Provincial Government or Molecool.
		</p>
	</section>

	<Rule kind="thick" class="my-8" />

	<!-- 3. Filter bar -->
	<section
		class="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-8"
	>
		<!-- Search (left) -->
		<div class="w-full max-w-md">
			<label class="flex items-center gap-2 border-b border-rule pb-2 focus-within:border-vermilion">
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="14"
					height="14"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
					class="text-vermilion shrink-0"
					aria-hidden="true"
				>
					<circle cx="11" cy="11" r="7"></circle>
					<path d="m20 20-3.5-3.5"></path>
				</svg>
				<input
					type="search"
					bind:value={query}
					aria-label="Search by neighborhood, address, or camera name"
					placeholder="Search by neighborhood, address, or name…"
					class="font-display w-full bg-transparent py-1 text-base text-ink italic placeholder:italic placeholder:text-ink-faded focus:outline-none"
				/>
			</label>
		</div>

		<!-- City chips (right) -->
		{#if topCities.length > 0}
			<nav class="flex flex-wrap items-center gap-x-5 gap-y-2 md:justify-end">
				{#each topCities as city (city.name)}
					{@const active = cityFilter === city.name}
					<button
						type="button"
						onclick={() => (cityFilter = active ? null : city.name)}
						aria-pressed={active}
						class="font-mono text-xs uppercase tracking-wider transition pb-0.5 {active
							? 'text-vermilion border-b border-vermilion'
							: 'text-ink-faded hover:text-ink border-b border-transparent'}"
					>
						{city.name}
					</button>
				{/each}
				{#if cityFilter}
					<button
						type="button"
						onclick={() => (cityFilter = null)}
						class="font-mono text-xs uppercase tracking-wider text-ink-faded hover:text-vermilion"
					>
						× Clear
					</button>
				{/if}
			</nav>
		{/if}
	</section>

	<Rule kind="thin" class="my-8" />

	{#if data.error}
		<div class="border border-vermilion bg-vermilion-soft/30 px-4 py-3 mb-8">
			<Kicker class="text-vermilion">Wire trouble</Kicker>
			<p class="font-display italic text-ink mt-1">{data.error}</p>
		</div>
	{/if}

	{#if filtered.length === 0}
		<!-- 9. Empty state -->
		<section class="py-24 text-center">
			<Kicker>Nothing matches</Kicker>
			<p class="font-display italic text-2xl text-ink-soft mt-4 max-w-lg mx-auto leading-snug">
				No cameras under that name. Try a different neighborhood.
			</p>
		</section>
	{:else if featured}
		<!-- 5. Featured camera -->
		<a
			href={`/camera/${featured.id}`}
			class="group block border border-rule bg-paper transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-12px_rgba(14,14,12,0.25)]"
		>
			<article class="grid grid-cols-1 md:grid-cols-5">
				<!-- Image (60%) -->
				<div class="md:col-span-3 aspect-video w-full bg-paper-2 overflow-hidden">
					{#if featured.image1 && !failedImages.has(featured.id)}
						<img
							src={featured.image1}
							alt={featured.cctv_name}
							loading="eager"
							decoding="async"
							onerror={() => markFailed(featured.id)}
							class="h-full w-full object-cover"
						/>
					{:else}
						<div class="flex h-full w-full flex-col items-center justify-center gap-2 bg-paper-2 px-6 text-center">
							<span class="kicker text-ink-faded">{featured.city_name}</span>
							<span class="font-display text-xl text-ink-soft leading-tight">{featured.cctv_name}</span>
						</div>
					{/if}
				</div>
				<!-- Text (40%) -->
				<div class="md:col-span-2 flex flex-col justify-center gap-4 p-6 md:p-8 border-t md:border-t-0 md:border-l border-rule">
					<Kicker>Featured</Kicker>
					<h2 class="font-display text-3xl leading-tight text-ink">
						{featured.cctv_name}
					</h2>
					<Byline>{featured.address} · {featured.city_name}</Byline>
					<div class="flex items-center justify-between pt-2">
						<LiveBadge />
						<span class="font-mono text-xs text-ink-faded">
							{(featured.view_count ?? 0).toLocaleString()} viewers
						</span>
					</div>
				</div>
			</article>
		</a>

		<Rule kind="thin" class="my-10" />
		<div class="text-center -mt-[1.45rem] mb-10">
			<span class="bg-paper px-4">
				<Kicker>The Stream</Kicker>
			</span>
		</div>

		<!-- 7. Camera grid -->
		<section class="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
			{#each visible as cam (cam.id)}
				<a href={`/camera/${cam.id}`} class="group block">
					<div
						class="aspect-video w-full bg-paper-2 overflow-hidden transition group-hover:outline group-hover:outline-1 group-hover:outline-vermilion group-hover:outline-offset-2"
					>
						{#if cam.image1 && !failedImages.has(cam.id)}
							<img
								src={cam.image1}
								alt={cam.cctv_name}
								loading="lazy"
								decoding="async"
								onerror={() => markFailed(cam.id)}
								class="h-full w-full object-cover"
							/>
						{:else}
							<div class="flex h-full w-full flex-col items-center justify-center gap-1.5 bg-paper-2 px-3 text-center">
								<span class="kicker text-ink-faded">{cam.city_name}</span>
								<span class="font-display text-sm text-ink-soft leading-tight line-clamp-2">{cam.cctv_name}</span>
							</div>
						{/if}
					</div>
					<div class="mt-3 space-y-1.5">
						<span class="kicker text-ink-faded">{cam.city_name}</span>
						<h3 class="font-display text-base leading-tight text-ink line-clamp-2">
							{cam.cctv_name}
						</h3>
						<Byline class="block line-clamp-1" >{truncate(cam.address ?? '', 48)}</Byline>
						<div class="flex items-center justify-between pt-1.5">
							<span class="font-mono text-[11px] text-ink-faded">
								{(cam.view_count ?? 0).toLocaleString()} viewers
							</span>
							<LiveBadge />
						</div>
					</div>
				</a>
			{/each}
		</section>

		<!-- 8. Sentinel -->
		<div bind:this={sentinel} class="h-10" aria-hidden="true"></div>
		{#if visibleCount < rest.length}
			<div class="py-6 text-center">
				<span class="font-mono text-[11px] uppercase tracking-wider text-ink-faded">
					Loading more vignettes · {(visible.length + 1).toLocaleString()} / {filtered.length.toLocaleString()}
				</span>
			</div>
		{/if}
	{/if}
</main>

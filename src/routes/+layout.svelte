<script lang="ts">
	import '../app.css';
	import { page } from '$app/state';
	import { BUILD_TIME } from '$lib/utils/dateModified';

	let { children } = $props();

	// Jakarta-time meta strip
	const now = new Date();
	const dateLine = new Intl.DateTimeFormat('en-GB', {
		weekday: 'long',
		day: 'numeric',
		month: 'long',
		year: 'numeric',
		timeZone: 'Asia/Jakarta'
	}).format(now);

	// Issue number = day-of-year in Asia/Jakarta
	function dayOfYearJakarta(d: Date): number {
		const jkt = new Date(d.toLocaleString('en-US', { timeZone: 'Asia/Jakarta' }));
		const start = new Date(jkt.getFullYear(), 0, 0);
		return Math.floor((jkt.getTime() - start.getTime()) / 86_400_000);
	}
	const issueNo = dayOfYearJakarta(now);
	const year = new Intl.DateTimeFormat('en-GB', {
		year: 'numeric',
		timeZone: 'Asia/Jakarta'
	}).format(now);

	const navItems = [
		{ href: '/', label: 'Index' },
		{ href: '/nearby', label: 'Nearby' },
		{ href: '/map', label: 'Atlas' }
	];

	function isActive(href: string): boolean {
		const path = page.url?.pathname ?? '/';
		if (href === '/') return path === '/';
		return path === href || path.startsWith(href + '/');
	}

	const orgJsonLd = {
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'Organization',
				'@id': 'https://streetside.mugnimaestra.dev/#organization',
				name: 'Streetside Jakarta',
				alternateName: 'Streetside',
				url: 'https://streetside.mugnimaestra.dev/',
				logo: 'https://streetside.mugnimaestra.dev/favicon.svg',
				description:
					'An independent real-time directory of 1,280 public CCTV street cameras in Jakarta, Indonesia. Not affiliated with Microsoft Streetside.',
				sameAs: ['https://github.com/mugnimaestra', 'https://mugnimaestra.dev'],
				founder: { '@id': 'https://streetside.mugnimaestra.dev/#person-mugnihadi' }
			},
			{
				'@type': 'Person',
				'@id': 'https://streetside.mugnimaestra.dev/#person-mugnihadi',
				name: 'Mugni Hadi',
				url: 'https://mugnimaestra.dev',
				sameAs: ['https://mugnimaestra.dev', 'https://github.com/mugnimaestra'],
				jobTitle: 'Independent Software Developer',
				worksFor: { '@id': 'https://streetside.mugnimaestra.dev/#organization' },
				knowsAbout: [
					'Software Engineering',
					'Web Development',
					'Open Data',
					'Urban Mobility',
					'Indonesia'
				],
				homeLocation: {
					'@type': 'Place',
					address: {
						'@type': 'PostalAddress',
						addressLocality: 'Jakarta',
						addressCountry: 'ID'
					}
				}
			},
			{
				'@type': 'WebSite',
				'@id': 'https://streetside.mugnimaestra.dev/#website',
				url: 'https://streetside.mugnimaestra.dev/',
				name: 'Streetside Jakarta',
				description: 'Live, from the street. 1,280 public CCTV cameras across Jakarta.',
				publisher: { '@id': 'https://streetside.mugnimaestra.dev/#organization' },
				inLanguage: 'en',
				dateModified: BUILD_TIME,
				potentialAction: {
					'@type': 'SearchAction',
					target: {
						'@type': 'EntryPoint',
						urlTemplate: 'https://streetside.mugnimaestra.dev/?q={search_term_string}'
					},
					'query-input': 'required name=search_term_string'
				}
			}
		]
	};
</script>

<svelte:head>
	<title>Streetside — Live, from the street.</title>
	<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
	{@html `<script type="application/ld+json">${JSON.stringify(orgJsonLd)}</script>`}
</svelte:head>

<a
	href="#main-content"
	class="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-wider focus:text-paper"
>
	Skip to content
</a>

<div class="min-h-screen flex flex-col">
	<header class="bg-[--paper]">
		<!-- Meta strip -->
		<div class="mx-auto max-w-7xl px-5 pt-3 pb-2 flex items-center justify-between gap-4">
			<span class="kicker">{dateLine} — Jakarta</span>
			<span class="kicker">Issue №{issueNo}</span>
		</div>

		<hr class="rule mx-auto max-w-7xl" />

		<!-- Masthead -->
		<div class="mx-auto max-w-7xl px-5 pt-6 pb-7 flex items-end justify-between gap-8 flex-wrap">
			<a href="/" class="block leading-none">
				<span
					class="headline block"
					style="font-size: clamp(3rem, 7vw, 5.5rem); font-variation-settings: 'opsz' 144, 'SOFT' 20;"
				>
					Streetside
				</span>
				<p class="byline mt-2 text-[14px]">Live, from the street.</p>
			</a>

			<nav class="flex items-baseline gap-7 pb-2" aria-label="Primary navigation">
				{#each navItems as item (item.href)}
					{@const active = isActive(item.href)}
					<a
						href={item.href}
						class="font-display text-[20px] leading-none pb-1 transition-colors {active
							? 'nav-active'
							: 'text-[--ink-soft] hover:text-[--vermilion]'}"
						style="font-variation-settings: 'opsz' 24, 'SOFT' 50;"
					>
						{item.label}
					</a>
				{/each}
			</nav>
		</div>

		<hr class="rule-thick mx-auto max-w-7xl" />
	</header>

	<main id="main-content" class="flex-1">
		{@render children()}
	</main>

	<footer class="mt-16 bg-[--paper]">
		<hr class="rule mx-auto max-w-7xl" />
		<div class="mx-auto max-w-7xl px-5 py-6 flex flex-col gap-3">
			<nav class="flex flex-wrap items-center gap-x-6 gap-y-2" aria-label="Footer navigation">
				<a href="/about" class="kicker text-ink-soft hover:text-vermilion transition-colors">About</a>
				<a href="/data-sources" class="kicker text-ink-soft hover:text-vermilion transition-colors">Data sources</a>
				<a href="/privacy" class="kicker text-ink-soft hover:text-vermilion transition-colors">Privacy</a>
				<a href="/changes" class="kicker text-ink-soft hover:text-vermilion transition-colors">Changes</a>
				<a href="/api/cameras" class="kicker text-ink-soft hover:text-vermilion transition-colors" rel="nofollow">API</a>
				<a href="/sitemap.xml" class="kicker text-ink-soft hover:text-vermilion transition-colors" rel="nofollow">Sitemap</a>
			</nav>
			<div class="flex flex-wrap items-baseline gap-x-6 gap-y-2" aria-label="Sources">
				<span class="kicker">Sources</span>
				<a href="https://molecool.id/" rel="noopener external" class="kicker text-ink-soft hover:text-vermilion transition-colors">Molecool aggregator</a>
				<a href="https://jakarta.go.id/" rel="noopener external" class="kicker text-ink-soft hover:text-vermilion transition-colors">Pemprov DKI Jakarta</a>
			</div>
			<div class="flex items-center justify-between gap-4 flex-wrap">
				<span class="kicker">
					Streetside Jakarta · Independent live transmissions from public street cameras · {year}
				</span>
				<span class="kicker">Jakarta · GMT+7</span>
			</div>
		</div>
	</footer>
</div>

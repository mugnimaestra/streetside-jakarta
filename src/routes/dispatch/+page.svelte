<script lang="ts">
	import Kicker from '$lib/components/Kicker.svelte';
	import Rule from '$lib/components/Rule.svelte';
	import Byline from '$lib/components/Byline.svelte';
	import BreadcrumbNav from '$lib/components/BreadcrumbNav.svelte';

	const breadcrumbs = [{ name: 'Streetside', href: '/' }, { name: 'Dispatch' }];

	const description =
		"The Dispatch — occasional field notes from Streetside Jakarta. Essays on reading the city through public CCTV: traffic patterns, dark cameras, and what the lens leaves out.";

	type Post = {
		slug: string;
		title: string;
		date: string;
		excerpt: string;
		readingTime: string;
	};

	const posts: Post[] = [
		{
			slug: 'reading-jakarta-traffic',
			title: 'How to read Jakarta traffic from a CCTV grid',
			date: '2026-04-15',
			excerpt:
				'Brake lights, weaving motorbikes, and ghost frames — a field guide to the city in motion.',
			readingTime: '6 min'
		},
		{
			slug: 'why-cameras-go-dark',
			title: 'Why cameras go dark, and what that means',
			date: '2026-04-22',
			excerpt:
				'Network drops, privacy zones, and frozen frames — how to tell silence from absence.',
			readingTime: '4 min'
		}
	];

	function formatDate(iso: string): string {
		const d = new Date(iso + 'T00:00:00+07:00');
		return d.toLocaleDateString('en-GB', {
			day: 'numeric',
			month: 'long',
			year: 'numeric'
		});
	}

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
				name: 'Dispatch',
				item: 'https://streetside.mugnimaestra.dev/dispatch'
			}
		]
	};

	const postKeywords: Record<string, string[]> = {
		'reading-jakarta-traffic': [
			'Jakarta traffic',
			'live CCTV',
			'traffic patterns',
			'rush hour Jakarta',
			'macet',
			'Pemprov DKI Jakarta',
			'Jakarta neighborhoods',
			'public CCTV',
			'traffic observation',
			'urban infrastructure'
		],
		'why-cameras-go-dark': [
			'Jakarta CCTV',
			'camera outage',
			'live stream reliability',
			'HLS video',
			'Pemprov DKI Jakarta',
			'Molecool aggregator',
			'infrastructure monitoring',
			'public CCTV',
			'stream availability',
			'Jakarta governance'
		]
	};

	const blogJsonLd = {
		'@context': 'https://schema.org',
		'@type': 'Blog',
		'@id': 'https://streetside.mugnimaestra.dev/dispatch#blog',
		name: 'The Dispatch',
		url: 'https://streetside.mugnimaestra.dev/dispatch',
		description,
		keywords: [
			'Jakarta',
			'CCTV',
			'public infrastructure',
			'live streams',
			'urban observation',
			'Indonesia',
			'transit',
			'Pemprov DKI Jakarta'
		],
		image: {
			'@type': 'ImageObject',
			url: 'https://streetside.mugnimaestra.dev/og-default.png',
			width: 1200,
			height: 630
		},
		publisher: { '@id': 'https://streetside.mugnimaestra.dev/#organization' },
		blogPost: posts.map((p) => ({
			'@type': 'BlogPosting',
			headline: p.title,
			url: `https://streetside.mugnimaestra.dev/dispatch/${p.slug}`,
			datePublished: p.date,
			description: p.excerpt,
			keywords: postKeywords[p.slug] ?? [],
			image: {
				'@type': 'ImageObject',
				url: 'https://streetside.mugnimaestra.dev/og-default.png',
				width: 1200,
				height: 630
			},
			author: { '@id': 'https://streetside.mugnimaestra.dev/#person-mugnihadi' }
		}))
	};
</script>

<svelte:head>
	<title>Dispatch — Streetside Jakarta</title>
	<meta name="description" content={description} />
	<link rel="canonical" href="https://streetside.mugnimaestra.dev/dispatch" />
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://streetside.mugnimaestra.dev/dispatch" />
	<meta property="og:title" content="Dispatch — Streetside Jakarta" />
	<meta property="og:description" content={description} />
	<meta property="og:site_name" content="Streetside Jakarta" />
	<meta property="og:locale" content="en_GB" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="Dispatch — Streetside Jakarta" />
	<meta name="twitter:description" content={description} />
	{@html `<script type="application/ld+json">${JSON.stringify(breadcrumbJsonLd)}</script>`}
	{@html `<script type="application/ld+json">${JSON.stringify(blogJsonLd)}</script>`}
</svelte:head>

<main class="mx-auto max-w-3xl px-5 py-12 md:py-16">
	<BreadcrumbNav items={breadcrumbs} class="mb-6" />

	<header>
		<Kicker>The Dispatch</Kicker>
		<h1 class="headline mt-3 text-5xl md:text-6xl">Notes from the field.</h1>
		<div class="mt-4">
			<Byline>An occasional log.</Byline>
		</div>
	</header>

	<Rule kind="thick" class="my-8" />

	<p class="dropcap text-ink mt-4 text-base leading-relaxed">
		The Dispatch is where the editor writes down what the cameras have been showing — patterns
		too slow for a news cycle, too specific for a guidebook. It is published when there is
		something worth saying, and not before. Each piece is a short essay, filed from Jakarta,
		written in the same evening it was reported. There is no schedule. There is no newsletter.
		If you want to read it, bookmark this page or subscribe via the RSS feed when it ships.
	</p>

	<Rule kind="thin" class="my-10" />

	<section aria-label="Recent dispatches" class="mt-2">
		{#each posts as post (post.slug)}
			<article class="border-rule border-t py-8 first:border-t-0 first:pt-0">
				<Kicker>{formatDate(post.date)} · {post.readingTime}</Kicker>
				<h2 class="font-display mt-2 text-2xl leading-tight md:text-3xl">
					<a
						href={`/dispatch/${post.slug}`}
						class="text-ink hover:text-vermilion transition-colors"
					>
						{post.title}
					</a>
				</h2>
				<p class="text-ink mt-3 text-base leading-relaxed">{post.excerpt}</p>
				<a
					href={`/dispatch/${post.slug}`}
					class="text-vermilion mt-3 inline-block text-sm underline-offset-2 hover:underline"
				>
					Read →
				</a>
			</article>
		{/each}
	</section>

	<Rule kind="thick" class="mt-12" />

	<footer class="mt-6 flex items-center justify-between gap-4">
		<Byline>Filed from Jakarta · GMT+7 · WIB</Byline>
		<a href="/feed.xml" class="text-ink-soft hover:text-vermilion font-mono text-xs">Subscribe via RSS →</a>
	</footer>
</main>

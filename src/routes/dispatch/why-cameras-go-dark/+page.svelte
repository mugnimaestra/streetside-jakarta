<script lang="ts">
	import Kicker from '$lib/components/Kicker.svelte';
	import Rule from '$lib/components/Rule.svelte';
	import Byline from '$lib/components/Byline.svelte';
	import BreadcrumbNav from '$lib/components/BreadcrumbNav.svelte';
	import { formatLastUpdated } from '$lib/utils/dateModified';

	const title = 'Why cameras go dark, and what that means';
	const url = 'https://streetside.mugnimaestra.dev/dispatch/why-cameras-go-dark';
	const datePublished = '2026-04-22';
	const DATE_MODIFIED = datePublished;
	const description =
		"When a Jakarta CCTV feed goes dark, it could be a network drop, a power cut, a privacy override, or a quietly frozen frame. Here is how to tell them apart.";

	const breadcrumbs = [
		{ name: 'Streetside', href: '/' },
		{ name: 'Dispatch', href: '/dispatch' },
		{ name: 'Why cameras go dark' }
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
				name: 'Dispatch',
				item: 'https://streetside.mugnimaestra.dev/dispatch'
			},
			{
				'@type': 'ListItem',
				position: 3,
				name: 'Why cameras go dark',
				item: url
			}
		]
	};

	const articleJsonLd = {
		'@context': 'https://schema.org',
		'@type': 'Article',
		'@id': url + '#article',
		headline: title,
		description,
		keywords: [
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
		],
		image: {
			'@type': 'ImageObject',
			url: 'https://streetside.mugnimaestra.dev/og-default.png',
			width: 1200,
			height: 630
		},
		url,
		datePublished,
		dateModified: datePublished,
		author: { '@id': 'https://streetside.mugnimaestra.dev/#person-mugnihadi' },
		publisher: { '@id': 'https://streetside.mugnimaestra.dev/#organization' },
		mainEntityOfPage: { '@type': 'WebPage', '@id': url },
		wordCount: 800,
		articleSection: 'Field Notes',
		inLanguage: 'en-GB'
	};

	const speakableJsonLd = {
		'@context': 'https://schema.org',
		'@type': 'WebPage',
		'@id': url + '#page',
		url,
		name: title,
		description,
		speakable: {
			'@type': 'SpeakableSpecification',
			cssSelector: ['.speakable', 'h1']
		}
	};
</script>

<svelte:head>
	<title>Why cameras go dark — Dispatch</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={url} />
	<meta property="og:type" content="article" />
	<meta property="og:url" content={url} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:site_name" content="Streetside Jakarta" />
	<meta property="og:locale" content="en_GB" />
	<meta property="article:published_time" content={datePublished} />
	<meta property="article:modified_time" content={datePublished} />
	<meta property="article:author" content="Mugni Hadi" />
	<meta property="article:section" content="Field Notes" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	{@html `<script type="application/ld+json">${JSON.stringify(breadcrumbJsonLd)}</script>`}
	{@html `<script type="application/ld+json">${JSON.stringify(articleJsonLd)}</script>`}
	{@html `<script type="application/ld+json">${JSON.stringify(speakableJsonLd)}</script>`}
</svelte:head>

<main class="mx-auto max-w-3xl px-5 py-12 md:py-16">
	<BreadcrumbNav items={breadcrumbs} class="mb-6" />

	<header>
		<Kicker>Field Notes · April 22, 2026</Kicker>
		<h1 class="headline mt-3 text-4xl md:text-5xl">{title}</h1>
		<div class="mt-4">
			<Byline>Mugni Hadi · 4 min</Byline>
		</div>
	</header>

	<Rule kind="thick" class="my-8" />

	<article class="font-display italic">
		<p class="speakable dropcap text-ink mt-4 text-base leading-relaxed">
			A dark camera is not the same as a quiet street. Most of the time, when a tile in the
			grid goes black or grey or — worse — perfectly still, the city behind it is carrying on
			exactly as it was a minute earlier. The camera has gone dark, not the world. Learning
			to read the difference is half of what makes a CCTV grid useful.
		</p>

		<p class="text-ink mt-6 text-base leading-relaxed">
			There are two families of reasons a camera stops sending pictures: technical and
			administrative. Both look identical from the outside. Both leave you with a frame that
			won't update. The grammar to tell them apart lives in the small details around the
			edge.
		</p>

		<p class="text-ink mt-4 text-base leading-relaxed">
			The technical reasons are the boring ones, and the most common. Network drops are
			first. The camera lives at the top of a pole, the pole is fed by a fibre run buried
			under a pavement, and pavements in Jakarta are renovated, dug up, and repaved on a
			schedule no one publishes. A backhoe through a duct will take a corridor of cameras
			offline for an afternoon. Power is second. PLN cuts happen. Some poles have backup
			batteries, most don't, and a four-hour outage in a substation will dim a whole
			neighbourhood's worth of feeds at once. Maintenance is third — a lens that needs
			cleaning, a heatsink that has finally given up, an SD card that has run out of writes
			after four years of continuous logging. None of these are conspiracies. They are just
			the slow attrition of hardware in a humid city.
		</p>

		<p class="text-ink mt-4 text-base leading-relaxed">
			The administrative reasons are the more interesting half. Some cameras are inside
			declared privacy zones — embassy perimeters, certain hospital entrances, a few
			military and police compounds — and the upstream feed is muted at the source. You
			will never see those frames, regardless of network health. Other cameras get switched
			off temporarily during ongoing investigations, when a court order or a police request
			asks the operator to suspend public access until further notice. Both look exactly
			like a dropped network from the outside. The only tell is duration: a network drop
			restores within hours, an administrative mute lasts days or weeks.
		</p>

		<p class="text-ink mt-4 text-base leading-relaxed">
			There is a third state, the most insidious, called the frozen frame. The connection is
			intact, the upstream is responding, the HTTP request returns a perfectly valid JPEG —
			but the JPEG is the same JPEG it returned five minutes ago, and the one before that.
			The camera process has crashed and is serving a cached image. To detect this, do not
			look at whether an image returns. Look at <em>which</em> image returns. Open the
			snapshot URL twice, thirty seconds apart, save both files, and compare them byte for
			byte. If they are identical, the camera is frozen.
		</p>

		<p class="text-ink mt-4 text-base leading-relaxed">
			A simpler heuristic: a true outage usually returns an HTTP 404 or a connection
			timeout. The Streetside index will mark these cameras as offline within a minute. A
			frozen camera returns 200 OK and a valid image, and is much harder to spot. We are
			working on a frame-hash check that will catch most of these, but in the meantime: if a
			feed looks too still to be Jakarta, trust your instinct. Jakarta is never that still.
			Look for the small things — a pedestrian's foot mid-step, the angle of a flag, the
			second hand of any visible clock. If none of those move across two refreshes, the
			camera has stopped, even if the request returned a perfectly valid frame.
		</p>

		<p class="text-ink mt-4 text-base leading-relaxed">
			There is also a fourth, rarer state worth naming: the rotated camera. Some PTZ
			(pan-tilt-zoom) units in the network are operator-controlled, and an operator
			occasionally swings them away from the public-facing scene to look at something else —
			a back alley, a parked vehicle, a roof. The feed is alive, the frame is fresh, but it
			is no longer showing the corner you expected. From the index it looks like the camera
			is broken because the still you remember has been replaced with an unfamiliar wall.
			Give it ten minutes and it usually swings back.
		</p>

		<p class="text-ink mt-4 text-base leading-relaxed">
			The honest answer to "why is this camera dark" is almost always mundane — a cable, a
			fuse, a forgotten reboot. Sometimes it is a deliberate quiet. Either way, the absence
			of an image is itself a kind of information. The grid does not just show you what is
			happening. It also shows you, in the dark squares, where the city has chosen, or been
			forced, to stop watching. Read the gaps the same way you read the frames.
		</p>
	</article>

	<Rule kind="thick" class="mt-12" />

	<footer class="mt-6 not-italic">
		<Byline>Filed from Jakarta · GMT+7 · WIB</Byline>
		<p class="text-ink-soft mt-3 text-sm">
			More from <a
				href="/dispatch"
				class="text-vermilion underline-offset-2 hover:underline">The Dispatch</a
			>.
		</p>
		<p class="kicker mt-4 text-ink-soft">
			Last updated: {formatLastUpdated(DATE_MODIFIED)}
		</p>
	</footer>
</main>

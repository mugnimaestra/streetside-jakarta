<script lang="ts">
	import Kicker from '$lib/components/Kicker.svelte';
	import Rule from '$lib/components/Rule.svelte';
	import Byline from '$lib/components/Byline.svelte';
	import BreadcrumbNav from '$lib/components/BreadcrumbNav.svelte';
	import { formatLastUpdated } from '$lib/utils/dateModified';

	const title = 'How to read Jakarta traffic from a CCTV grid';
	const url = 'https://streetside.mugnimaestra.dev/dispatch/reading-jakarta-traffic';
	const datePublished = '2026-04-15';
	const DATE_MODIFIED = datePublished;
	const description =
		'A field guide to reading Jakarta traffic from a wall of CCTV feeds — brake lights, weaving motorbikes, ghost frames, and the corridors that turn red on schedule.';

	const breadcrumbs = [
		{ name: 'Streetside', href: '/' },
		{ name: 'Dispatch', href: '/dispatch' },
		{ name: 'Reading Jakarta traffic' }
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
				name: 'Reading Jakarta traffic',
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
		wordCount: 1200,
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
	<title>How to read Jakarta traffic — Dispatch</title>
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
		<Kicker>Field Notes · April 15, 2026</Kicker>
		<h1 class="headline mt-3 text-4xl md:text-5xl">{title}</h1>
		<div class="mt-4">
			<Byline>Mugni Hadi · 6 min</Byline>
		</div>
	</header>

	<Rule kind="thick" class="my-8" />

	<article class="font-display italic">
		<p class="speakable dropcap text-ink mt-4 text-base leading-relaxed">
			A wall of CCTV feeds is, at first, just noise. Twelve thumbnails, all the same grey
			afternoon, all the same vague suggestion of cars. Stare at it for a week and the noise
			begins to resolve. The grid is a sentence. Each camera is a word. The traffic is the
			grammar — and Jakarta, like any city worth watching, has a grammar all its own.
		</p>

		<p class="text-ink mt-6 text-base leading-relaxed">
			Start with brake lights. They are the loudest thing in the frame even when the frame is
			silent. A single red dot in motion is somebody slowing for a turn. A cluster of red
			dots, all stationary, is a queue. A constellation of red dots that pulses in waves —
			brightening, fading, brightening again — is a shockwave, a phantom jam moving backward
			through traffic at roughly fifteen kilometres an hour. You will see this most clearly on
			elevated cameras pointed down a long straight: Sudirman, MH Thamrin, the inner toll. The
			wave is the city telling you that something happened a kilometre ahead, and the news is
			only now arriving.
		</p>

		<p class="text-ink mt-4 text-base leading-relaxed">
			Then watch the motorbikes. In Jakarta they are the corpuscles of the traffic
			bloodstream — when the cars stop, the motorbikes find the gaps and keep moving. A
			healthy flow shows bikes weaving in continuous diagonals between lanes. A jam shows
			bikes climbing onto the pavement, threading the wrong way down a shoulder, mounting
			medians. When you see two-wheelers stop entirely — actually stop, engines off, riders
			standing on the asphalt — that is a serious closure. The cars will not move for an
			hour.
		</p>

		<p class="text-ink mt-4 text-base leading-relaxed">
			Lane-changing patterns are the third dialect. Free-flow traffic shows clean, decisive
			lane changes — one signal, one swerve, gone. Congested traffic shows hesitant,
			incremental drift: a Toyota nosing six inches into the next lane, holding, retreating,
			trying again. Multiply that across a frame and you get the visual texture of a slow
			road, even if no individual vehicle has actually stopped. The cars are negotiating, not
			driving.
		</p>

		<p class="text-ink mt-4 text-base leading-relaxed">
			To see direction of flow, do not trust a single frame. Open the same camera in two
			browser tabs, refresh both, and compare them thirty seconds apart. Pick a single
			distinctive vehicle — a white box truck, a green angkot, a courier on a yellow Honda —
			and find it in both frames. The vector from the first frame to the second is your
			ground truth. If that white truck has moved a hundred metres in thirty seconds you are
			looking at roughly twelve kilometres an hour. If it has moved twenty metres you are
			looking at a crawl. If it has not moved at all, the traffic is stopped, or the camera
			is.
		</p>

		<p class="text-ink mt-4 text-base leading-relaxed">
			Which brings us to the ghost frame. A frozen feed and an empty road look exactly the
			same in a still image — both show no motion. The trick is to look at the
			non-vehicular elements. Are pedestrians on the pavement walking? Are the leaves on the
			tree at the edge of the frame trembling in the wind? Is the timestamp in the corner of
			the overlay still ticking? If any of these things are static, the camera is the thing
			that has stopped, not the city. Jakarta is almost never empty. Jakarta is almost never
			still. A genuinely empty frame is the alarm — usually it means a presidential motorcade
			is about to come through, or it is four in the morning on Idul Fitri.
		</p>

		<p class="text-ink mt-4 text-base leading-relaxed">
			Specific corridors have specific tells. Sudirman southbound between six and nine in the
			evening is the classic homeward squeeze — three lanes of brake lights, a steady drip of
			motorbikes mounting the pavement near Bendungan Hilir. Casablanca eastbound between
			four and seven is the Kuningan exodus, made worse by every Friday and every rain.
			Gatot Subroto in either direction will turn red the instant a Transjakarta bus needs
			to cross a non-busway lane. The toll plazas at Cawang and Kebon Jeruk dilate and
			contract on a schedule you can almost set a watch by. Watch them for a month and you
			will know the rhythm of a city of ten million by its pulse points.
		</p>

		<p class="text-ink mt-4 text-base leading-relaxed">
			Weather changes the grammar entirely. A wet road throws off everything you have just
			learned. Brake lights bloom into halos on the lens. Reflections double every vehicle.
			Lane discipline collapses because nobody wants to drive on the painted lines, which are
			slicker than the asphalt. The traffic moves slower but, paradoxically, looks busier in
			the frame because every car is throwing a wake of spray. Learn to discount the rain.
			A wet Sudirman at speed is still flowing, even if it looks like a slow simmer. The way
			to confirm is to find a single bus and time it across two camera fields — buses are
			large enough to track through any weather, and they tell you the truth about the
			corridor.
		</p>

		<p class="text-ink mt-4 text-base leading-relaxed">
			Time of day matters too. The morning peak begins at six and crests around eight,
			tapering by half past nine. The midday lull, between ten and three, is the only window
			when most of the city is genuinely free-flowing — even Sudirman moves. The afternoon
			builds slowly from four, peaks brutally between six and seven, and only releases by
			nine. After ten the cameras show a different city: emptier roads, a few late buses,
			motorbike couriers in long convoys, the streetlights making the asphalt look almost
			navy. Each of these regimes has its own normal, and what looks like a jam at midday
			would barely register at six in the evening.
		</p>

		<p class="text-ink mt-4 text-base leading-relaxed">
			And then — this is the important part — remember what the cameras do not show. They do
			not show sound. The horn that has been blaring for three minutes is invisible. They do
			not show heat. The asphalt at noon is forty-five degrees and the inside of every car
			is hotter, and you cannot see that. They do not show smell — the diesel, the satay
			smoke from a kaki lima at the kerb, the rain that is about to start because the air
			has gone heavy. They do not show conversations between drivers leaning out of windows
			at a junction, or the calculation a motorbike rider makes in the half-second before
			squeezing between two trucks, or the patience of the parking attendant waving a Toyota
			Avanza into a space that is, by any measurement, two centimetres too small. The grid
			gives you geometry and motion. The city itself is something only the people inside it
			ever fully see. The cameras are a window. Don't mistake them for the room.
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

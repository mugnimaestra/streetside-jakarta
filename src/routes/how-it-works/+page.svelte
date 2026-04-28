<script lang="ts">
	import Kicker from '$lib/components/Kicker.svelte';
	import Rule from '$lib/components/Rule.svelte';
	import Byline from '$lib/components/Byline.svelte';
	import BreadcrumbNav from '$lib/components/BreadcrumbNav.svelte';
	import { formatLastUpdated } from '$lib/utils/dateModified';

	const DATE_MODIFIED = '2026-04-28';

	const breadcrumbs = [{ name: 'Streetside', href: '/' }, { name: 'How It Works' }];

	const description =
		'A three-minute field guide to finding a live CCTV camera near you in Jakarta — using the Streetside index, Nearby geolocation, or the Atlas map.';

	const howToJsonLd = {
		'@context': 'https://schema.org',
		'@type': 'HowTo',
		name: 'How to find a live CCTV camera in Jakarta',
		description,
		dateModified: DATE_MODIFIED,
		datePublished: DATE_MODIFIED,
		totalTime: 'PT3M',
		supply: [{ '@type': 'HowToSupply', name: 'Web browser' }],
		tool: [{ '@type': 'HowToTool', name: 'Streetside Jakarta' }],
		step: [
			{
				'@type': 'HowToStep',
				position: 1,
				name: 'Open the Index',
				text: 'Visit the Streetside Jakarta homepage. Use the search box or tap a city chip — Jakarta Pusat, Selatan, Barat, Timur, Utara — to filter the camera list.',
				url: 'https://streetside.mugnimaestra.dev/'
			},
			{
				'@type': 'HowToStep',
				position: 2,
				name: 'Or use Nearby',
				text: 'Tap Nearby on the homepage. Grant geolocation permission once and the page returns the closest cameras to your current position, sorted by distance.',
				url: 'https://streetside.mugnimaestra.dev/nearby'
			},
			{
				'@type': 'HowToStep',
				position: 3,
				name: 'Or open the Atlas',
				text: 'Open the Atlas map for a spatial view. Pan and zoom the MapLibre canvas; each pin is a live camera. Click a pin to preview and jump to its detail page.',
				url: 'https://streetside.mugnimaestra.dev/atlas'
			},
			{
				'@type': 'HowToStep',
				position: 4,
				name: 'Pick a camera',
				text: 'On the camera detail page an HLS player auto-loads the live stream, with a still poster while it buffers. Metadata, coordinates, and a small map sit beside it.',
				url: 'https://streetside.mugnimaestra.dev/'
			},
			{
				'@type': 'HowToStep',
				position: 5,
				name: 'Watch and reload',
				text: 'HLS playback runs roughly one to three seconds behind real time. Stream tokens refresh every few minutes. If a camera goes dark, reload the page or try a neighbour.',
				url: 'https://streetside.mugnimaestra.dev/'
			}
		]
	};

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
				name: 'How It Works',
				item: 'https://streetside.mugnimaestra.dev/how-it-works'
			}
		]
	};

	const speakableJsonLd = {
		'@context': 'https://schema.org',
		'@type': 'WebPage',
		'@id': 'https://streetside.mugnimaestra.dev/how-it-works#page',
		url: 'https://streetside.mugnimaestra.dev/how-it-works',
		name: 'How It Works — Streetside Jakarta',
		description,
		dateModified: DATE_MODIFIED,
		datePublished: DATE_MODIFIED,
		speakable: {
			'@type': 'SpeakableSpecification',
			cssSelector: ['#how-it-works-summary', '.speakable', 'h1']
		}
	};
</script>

<svelte:head>
	<title>How It Works — Streetside Jakarta</title>
	<meta name="description" content={description} />
	<link rel="canonical" href="https://streetside.mugnimaestra.dev/how-it-works" />
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://streetside.mugnimaestra.dev/how-it-works" />
	<meta property="og:title" content="How It Works — Streetside Jakarta" />
	<meta property="og:description" content={description} />
	<meta property="og:site_name" content="Streetside Jakarta" />
	<meta property="og:locale" content="en_GB" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="How It Works — Streetside Jakarta" />
	<meta name="twitter:description" content={description} />
	{@html `<script type="application/ld+json">${JSON.stringify(howToJsonLd)}</script>`}
	{@html `<script type="application/ld+json">${JSON.stringify(breadcrumbJsonLd)}</script>`}
	{@html `<script type="application/ld+json">${JSON.stringify(speakableJsonLd)}</script>`}
</svelte:head>

<main class="mx-auto max-w-3xl px-5 py-12 md:py-16">
	<BreadcrumbNav items={breadcrumbs} class="mb-6" />

	<header>
		<Kicker>Field Guide</Kicker>
		<h1 class="headline mt-3 text-5xl md:text-6xl">How to find a camera near you.</h1>
		<div class="mt-4">
			<Byline author="Streetside Editorial" date={DATE_MODIFIED} />
		</div>
	</header>

	<p
		id="how-it-works-summary"
		class="speakable font-body text-ink-soft mt-6 max-w-3xl text-lg leading-relaxed"
	>
		<strong class="text-ink">In brief:</strong> Streetside Jakarta pulls a list of public DKI Jakarta
		CCTV streams from the Molecool aggregator API, refreshes the catalogue every sixty seconds at the
		edge, and serves each camera as an HLS video element rendered in the browser. Cached preview thumbnails
		update on the same cadence. The site adds search, distance-from-you sorting, neighbourhood grouping,
		and a single-page Jakarta basemap on top of that feed.
	</p>

	<Rule kind="thick" class="my-8" />

	<article class="font-display italic">
		<p class="speakable dropcap text-ink mt-4 text-base leading-relaxed">
			There are about 1,280 public street cameras pointed at Jakarta, and most of the time they are
			pointed at no-one. This page is the shortest path between you and one of them. Whether you
			want to check the Sudirman traffic before leaving the office, watch the Ciliwung swell during
			a storm, or simply look at a quiet kampung intersection at three in the morning, the moves are
			the same. Open a list. Pick a camera. Watch. There are three ways into the catalogue — by
			search, by geolocation, by map — and they all converge on the same player. The five steps
			below cover every one of them, with the small caveats that come from working with a live
			public feed.
		</p>

		<Rule kind="thin" class="my-8" />

		<ol class="space-y-10">
			<li>
				<Kicker>Step 1</Kicker>
				<h3 class="headline mt-2 text-2xl not-italic md:text-3xl">Open the Index</h3>
				<p class="speakable text-ink mt-3 text-base leading-relaxed">
					Go to <a href="/" class="text-vermilion underline-offset-2 hover:underline"
						>streetside.mugnimaestra.dev</a
					>. The homepage is the index — every active camera, paginated and searchable. Type a
					street name, a landmark, or a kelurahan into the search box and the list filters as you
					type. Underneath sit five city chips: Jakarta Pusat, Selatan, Barat, Timur, Utara. Tap
					one to scope the index to a single administrative district. The cards show a still
					thumbnail, the camera name, and the district. Click any card to open its detail page.
				</p>
			</li>

			<li>
				<Kicker>Step 2</Kicker>
				<h3 class="headline mt-2 text-2xl not-italic md:text-3xl">Or use Nearby</h3>
				<p class="text-ink mt-3 text-base leading-relaxed">
					If you are physically in Jakarta, <a
						href="/nearby"
						class="text-vermilion underline-offset-2 hover:underline">Nearby</a
					>
					is faster than searching. Tap it and the browser asks for permission to share your location
					— grant it once. The page sorts every camera by haversine distance from your current point
					and lists the closest twenty or so, with the distance in metres or kilometres against each
					one. The permission is stored by your browser, not by us; revoke it any time from your address
					bar. No location data ever leaves the device.
				</p>
			</li>

			<li>
				<Kicker>Step 3</Kicker>
				<h3 class="headline mt-2 text-2xl not-italic md:text-3xl">Or open the Atlas</h3>
				<p class="text-ink mt-3 text-base leading-relaxed">
					For a spatial view, open the <a
						href="/atlas"
						class="text-vermilion underline-offset-2 hover:underline">Atlas</a
					>. The whole city loads as a MapLibre canvas with one pin per active camera. Pan and
					zoom with mouse, trackpad, or two fingers. Pins cluster at low zoom and separate as you
					move closer. Click a pin and a small popover shows the camera name and a thumbnail; the
					same click opens the detail page. The Atlas is the right tool when you are looking for a
					camera by geography rather than by name.
				</p>
			</li>

			<li>
				<Kicker>Step 4</Kicker>
				<h3 class="headline mt-2 text-2xl not-italic md:text-3xl">Pick a camera</h3>
				<p class="text-ink mt-3 text-base leading-relaxed">
					Whichever route you took, you land on the same detail page. An HLS player sits at the
					top, autoplaying the live stream, muted by default, with a still poster while the first
					segment buffers. Beneath it: the camera name, the district, the precise coordinates, a
					small inset map, and a link to copy a permalink. The player works in every modern
					browser — Safari uses native HLS, everyone else uses hls.js, transparently. No plugin,
					no app, no account.
				</p>
			</li>

			<li>
				<Kicker>Step 5</Kicker>
				<h3 class="headline mt-2 text-2xl not-italic md:text-3xl">Watch and reload</h3>
				<p class="text-ink mt-3 text-base leading-relaxed">
					Live is not instant. Expect a one- to three-second lag from real time — that is HLS
					doing its job, segmenting the stream so it survives weak connections. Streaming tokens
					on the upstream feed expire every few minutes; if your video freezes, reload the page
					and a fresh token arrives. Some cameras go dark for hours or days at a time when the
					city is doing maintenance. If a particular camera will not load, try a neighbour on the
					Atlas. There is almost always one nearby.
				</p>
			</li>
		</ol>

		<Rule kind="thin" class="my-10" />

		<Kicker>A note on what you are watching</Kicker>
		<p class="text-ink mt-4 text-base leading-relaxed">
			These are public cameras, owned and operated by the DKI Jakarta provincial government, and
			already published on the city's own dashboard. Streetside is a re-skin — a slower, quieter,
			more readable frontend on top of the same feeds. We do not record. We do not store frames. We
			do not run computer vision over what comes back. Each player session is a transient pipe
			between you and the upstream, proxied through this site so that your browser never speaks
			directly to the source.
		</p>

		<p class="text-ink mt-4 text-base leading-relaxed">
			Coverage is not uniform. Central business districts and the toll plazas are dense; some
			outlying kelurahan have a single camera or none. The map will tell you the truth — empty
			patches are empty because the city has not put a camera there, not because we are hiding
			anything. Latency varies with the quality of the upstream feed; on a busy night the
			Sudirman cameras can drift to four or five seconds behind. That is the cost of running over
			the public internet, and the price of not needing an account to watch.
		</p>

		<p class="text-ink mt-4 text-base leading-relaxed">
			If a camera you remember is missing, or one is pointed somewhere it should not be, write to
			<a
				href="mailto:hello@streetside.mugnimaestra.dev"
				class="text-vermilion underline-offset-2 hover:underline"
				>hello@streetside.mugnimaestra.dev</a
			>. The full provenance chain lives on the
			<a href="/data-sources" class="text-vermilion underline-offset-2 hover:underline"
				>Data sources</a
			> page.
		</p>
	</article>

	<Rule kind="thick" class="mt-12" />

	<footer class="mt-6">
		<Byline author="Streetside Editorial" date={DATE_MODIFIED} />
		<p class="kicker mt-4 text-ink-soft">
			Last updated: {formatLastUpdated(DATE_MODIFIED)}
		</p>
	</footer>
</main>

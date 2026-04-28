<script lang="ts">
	import Kicker from '$lib/components/Kicker.svelte';
	import Rule from '$lib/components/Rule.svelte';
	import Byline from '$lib/components/Byline.svelte';
	import BreadcrumbNav from '$lib/components/BreadcrumbNav.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	const SITE = 'https://streetside.mugnimaestra.dev';

	const CENTROIDS: Record<string, { lat: number; lng: number }> = {
		'jakarta-pusat': { lat: -6.186, lng: 106.834 },
		'jakarta-selatan': { lat: -6.261, lng: 106.81 },
		'jakarta-barat': { lat: -6.168, lng: 106.762 },
		'jakarta-utara': { lat: -6.121, lng: 106.871 },
		'jakarta-timur': { lat: -6.225, lng: 106.9 },
		'kepulauan-seribu': { lat: -5.625, lng: 106.58 },
		'kota-administrasi-jakarta-pusat': { lat: -6.186, lng: 106.834 },
		depok: { lat: -6.402, lng: 106.794 }
	};

	type NContent = {
		lede: string;
		whatYoullSee: string;
		notableStreets: string[];
		aboutCoverage: string;
	};

	const NEIGHBORHOOD_CONTENT: Record<string, NContent> = {
		'jakarta-pusat': {
			lede: "Jakarta Pusat is the administrative spine of the capital — the district where the ministries sit, where the presidential palace keeps its lawn, and where Monas, the national monument, throws its long obelisk shadow across Merdeka Square at dusk. The cameras here are denser than anywhere else in the city, because this is the part of Jakarta the state most wants to watch.",
			whatYoullSee: "Expect the polished surfaces of central government: the boulevards around Merdeka Square, the slow-moving traffic on Sudirman and Thamrin, the constant shuffle around Stasiun Gambir. Many lenses are pointed at intersections that have been timed and re-timed for decades. Others frame the long approaches to ministerial buildings, where the only motion for minutes at a time is a security guard's umbrella shifting in the wind.",
			notableStreets: [
				'Jalan Medan Merdeka Barat',
				'Jalan M.H. Thamrin',
				'Jalan Jenderal Sudirman',
				'Jalan Kebon Sirih',
				'Jalan Veteran'
			],
			aboutCoverage: "Coverage in Jakarta Pusat is the deepest in the network — the dashboards count more cameras here than in any other district, and most are well-maintained, which means the image refresh tends to be steadier and the framing less likely to drift. If a camera in this district goes dark, it usually comes back within a day. Operationally, this is the part of the city where the state most clearly invests in seeing itself."
		},
		'jakarta-selatan': {
			lede: "Jakarta Selatan is the other half of the capital's centre of gravity — the embassies, the malls of Senayan and Kemang, the old kampung lanes that have been quietly absorbed into a city of glass towers. The cameras here read less like state surveillance and more like traffic management, with a thick concentration along the arteries that funnel commuters into the central business district every morning.",
			whatYoullSee: "Long approaches on Sudirman as it bleeds south into Senopati. The TransJakarta corridors. The roundabouts at Semanggi and Bundaran HI, which photograph well at dawn and badly at every other hour. A handful of lenses sit on the side streets of Kemang and Cipete, where the city slows into something residential and tree-lined. Expect motorbike packs, the orange of Gojek jackets, and the long Friday-evening tailbacks toward the southern suburbs.",
			notableStreets: [
				'Jalan Jenderal Sudirman',
				'Jalan Senopati',
				'Jalan Kemang Raya',
				'Jalan Wolter Monginsidi',
				'Jalan Antasari'
			],
			aboutCoverage: "Coverage in Jakarta Selatan runs a close second to Jakarta Pusat, weighted heavily toward the commercial corridors and the embassy belt. Residential coverage thins quickly once you move off the named arteries — there are entire RT and RW that the network does not reach. What's pointed at the city here is mostly pointed at its traffic, not its life."
		},
		'jakarta-barat': {
			lede: "Jakarta Barat is the working west — Glodok and Kota Tua at its edge, the long flat stretches of Daan Mogot, and the older industrial belts that run toward the airport. It is the district where the city's Chinese-Indonesian commercial history lives most visibly, and where the cameras tend to face the long, broad roads that move freight as much as commuters.",
			whatYoullSee: "Wide intersections on Daan Mogot, the elevated traffic on Tomang, and the older grid around Kota Tua, where the colonial-era buildings have been progressively restored and the camera frames sometimes catch the brick facades from awkward angles. Expect heavier truck traffic than the southern districts, and a higher density of small-shop frontage in the lens.",
			notableStreets: [
				'Jalan Daan Mogot',
				'Jalan Tomang Raya',
				'Jalan S. Parman',
				'Jalan Gajah Mada',
				'Jalan Hayam Wuruk'
			],
			aboutCoverage: "Coverage in Jakarta Barat is uneven. The major arteries are well-watched, particularly anything connected to the toll road system, but the older neighbourhoods around Tambora and Taman Sari fade quickly from the network. A few cameras on the Kota Tua side were installed for tourism management and frame the old square from fixed angles that have not changed in years."
		},
		'jakarta-utara': {
			lede: "Jakarta Utara is the port and the coast — Tanjung Priok, the long flat stretches of reclaimed land, and the older fishing kampung that survive in the gaps between container terminals. The cameras here look outward as often as inward, framing the long approaches to the port and the slow, salt-bleached intersections of the northern coast road.",
			whatYoullSee: "The container traffic at Priok, the long causeway approaches into Ancol, and the wide flat boulevards of Sunter and Kelapa Gading. A handful of lenses sit at the entrance points to the toll road that runs along the coast. Expect heavier weather than the southern districts — the air is saltier, the light flatter, and the cameras tend to fog earlier in the season.",
			notableStreets: [
				'Jalan Yos Sudarso',
				'Jalan R.E. Martadinata',
				'Jalan Boulevard Raya',
				'Jalan Pluit Selatan',
				'Jalan Lodan Raya'
			],
			aboutCoverage: "Coverage along the coast is thinner than the central districts, and weighted toward the port-access roads and the toll system. The kampung streets behind the container yards are mostly unwatched. When a camera goes dark in Jakarta Utara, the salt air is often to blame, and the recovery time is correspondingly longer."
		},
		'jakarta-timur': {
			lede: "Jakarta Timur is the residential east — kampung deep, university-anchored at Rawamangun, and laced with the long arterials that connect the capital to its bedroom suburbs. The cameras here are spread thin across a large area, and the framing tends toward intersection management rather than landmark photography.",
			whatYoullSee: "The long approach roads to Cawang and the toll-road interchange. The slow grid around Jatinegara market. The flyovers at Pramuka and Otto Iskandar Dinata. Expect a higher density of green minivans, the older angkot routes that still serve the eastern kampung, and the long evening tailbacks of commuters returning from the central business district.",
			notableStreets: [
				'Jalan Otto Iskandardinata',
				'Jalan D.I. Panjaitan',
				'Jalan Raya Bogor',
				'Jalan Pramuka',
				'Jalan Matraman Raya'
			],
			aboutCoverage: "Coverage in Jakarta Timur covers the major routes well, but the residential interior — Pondok Bambu, Duren Sawit, the older parts of Cakung — is mostly unwatched by this network. The cameras here that work tend to work consistently; the cameras that drift tend to drift for a long time before anyone notices."
		},
		'kepulauan-seribu': {
			lede: "Kepulauan Seribu, the Thousand Islands, is the small archipelago that stretches into the Java Sea north of the capital. Administratively a Jakarta district, functionally a separate world: a chain of low coral islands, a few hundred fishermen, and a tourism economy that runs on weekend speedboats from Marina Ancol.",
			whatYoullSee: "Very little, by Jakarta standards. The handful of cameras that exist here are pointed at jetties and at the small administrative buildings on the inhabited islands. Expect long stretches of sea and sky in the frame, with the occasional speedboat or fishing pinisi crossing slowly through the lower third of the image.",
			notableStreets: [
				'Pulau Pramuka jetty',
				'Pulau Tidung crossing',
				'Pulau Kelapa landing',
				'Pulau Harapan dock'
			],
			aboutCoverage: "Coverage in Kepulauan Seribu is the thinnest of any district in the network — a token presence on the larger inhabited islands, nothing else. Connectivity is the limiting factor: a camera that goes dark out here often stays dark, because the engineering trip is non-trivial and the priority list is long."
		},
		'kota-administrasi-jakarta-pusat': {
			lede: "An administrative re-labelling of Jakarta Pusat that appears in the API for historical reasons. The cameras here overlap with the main Jakarta Pusat coverage, but were registered under the longer official designation used in older provincial paperwork.",
			whatYoullSee: "The same central Jakarta you would see filed under Jakarta Pusat — Merdeka Square, the ministerial boulevards, the ring of cameras around the presidential palace — but accessed through a parallel administrative slug that has survived several redesigns of the upstream system.",
			notableStreets: [
				'Jalan Medan Merdeka Selatan',
				'Jalan Medan Merdeka Utara',
				'Jalan Abdul Muis',
				'Jalan Tanah Abang'
			],
			aboutCoverage: "This grouping exists because the upstream city government API still returns the longer historical name on a subset of cameras. We surface it as its own neighborhood for completeness; in practice, treat it as a sibling of Jakarta Pusat with the same operational characteristics."
		},
		depok: {
			lede: "Depok is technically a separate municipality, lying just south of the DKI Jakarta border, but the network treats it as part of the metropolitan coverage because the commuter flow makes the boundary mostly notional. The cameras here cluster at the points where the Jakarta-bound traffic crosses out of West Java into the capital.",
			whatYoullSee: "The long approach on Margonda Raya. The intersection cameras around Universitas Indonesia. The toll-road feeders that join the southern Jakarta grid. Expect heavy student presence in frame around the UI campus, motorbike-dense intersections at Lenteng Agung, and the steady commuter shuffle north toward Pasar Minggu.",
			notableStreets: [
				'Jalan Margonda Raya',
				'Jalan Raya Bogor',
				'Jalan Juanda',
				'Jalan Akses UI'
			],
			aboutCoverage: "Coverage in Depok is partial — only the cameras nearest the Jakarta border are fed into the provincial network, and the interior of the municipality runs on its own systems that we do not surface. Treat what's here as a thin slice of the southern commuter belt rather than a complete picture of the city."
		}
	};

	const FALLBACK: NContent = {
		lede: '',
		whatYoullSee: '',
		notableStreets: [],
		aboutCoverage: ''
	};

	const content = $derived<NContent>(NEIGHBORHOOD_CONTENT[data.slug] ?? FALLBACK);
	const centroid = $derived(CENTROIDS[data.slug] ?? { lat: -6.2, lng: 106.85 });

	const PAGE_URL = $derived(`${SITE}/neighborhoods/${data.slug}`);
	const TITLE = $derived(`${data.cityName} — Streetside Jakarta`);
	const DESC = $derived(
		content.lede
			? content.lede.slice(0, 180).replace(/\s+\S*$/, '') + '…'
			: `${data.totalCount} live CCTV cameras in ${data.cityName}, Jakarta. Refreshed every minute.`
	);
	const OG_IMAGE = $derived(
		data.cameras.length > 0 ? `${SITE}/img-cache/${data.cameras[0].id}/preview.jpg` : `${SITE}/favicon.png`
	);

	const breadcrumbItems = $derived([
		{ name: 'Streetside', href: '/' },
		{ name: 'Neighborhoods', href: '/neighborhoods' },
		{ name: data.cityName }
	]);

	const placeJsonLd = $derived({
		'@context': 'https://schema.org',
		'@type': 'Place',
		name: data.cityName,
		url: PAGE_URL,
		containedInPlace: { '@type': 'AdministrativeArea', name: 'DKI Jakarta' },
		geo: {
			'@type': 'GeoCoordinates',
			latitude: centroid.lat,
			longitude: centroid.lng
		}
	});

	const breadcrumbJsonLd = $derived({
		'@context': 'https://schema.org',
		'@type': 'BreadcrumbList',
		itemListElement: [
			{ '@type': 'ListItem', position: 1, name: 'Streetside', item: SITE },
			{ '@type': 'ListItem', position: 2, name: 'Neighborhoods', item: `${SITE}/neighborhoods` },
			{ '@type': 'ListItem', position: 3, name: data.cityName, item: PAGE_URL }
		]
	});

	const cameraItemListJsonLd = $derived({
		'@context': 'https://schema.org',
		'@type': 'ItemList',
		'@id': `${PAGE_URL}/#camera-list`,
		name: `CCTV cameras in ${data.cityName}`,
		description: `Live public CCTV street cameras located in the ${data.cityName} neighborhood of Jakarta. ${data.totalCount} cameras in total${data.totalCount > 30 ? '; first 30 listed here' : ''}.`,
		numberOfItems: data.totalCount,
		itemListOrder: 'https://schema.org/ItemListUnordered',
		mainEntityOfPage: PAGE_URL,
		itemListElement: data.cameras.slice(0, 30).map((cam, i) => ({
			'@type': 'ListItem',
			position: i + 1,
			url: `${SITE}/camera/${cam.id}`,
			name: cam.cctv_name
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
	{@html `<script type="application/ld+json">${JSON.stringify(placeJsonLd)}</script>`}
	{#if data.cameras.length > 0}
		{@html `<script type="application/ld+json">${JSON.stringify(cameraItemListJsonLd)}</script>`}
	{/if}
</svelte:head>

<main class="mx-auto max-w-5xl px-5 py-12 md:py-16">
	<BreadcrumbNav items={breadcrumbItems} class="mb-6" />

	<header class="max-w-3xl">
		<Kicker>{data.cityName.toUpperCase()}</Kicker>
		<h1 class="headline mt-3 text-4xl md:text-6xl">
			{data.cityName}, in {data.totalCount.toLocaleString('en-GB')}
			{data.totalCount === 1 ? 'camera' : 'cameras'}.
		</h1>
		<div class="mt-4">
			<Byline>
				{data.totalCount.toLocaleString('en-GB')} live feeds · Filed from Jakarta · WIB · GMT+7
			</Byline>
		</div>
	</header>

	<Rule kind="thick" class="my-8" />

	<article class="max-w-3xl">
		{#if content.lede}
			<p class="dropcap text-ink mt-4 text-base leading-relaxed">{content.lede}</p>
		{/if}

		{#if content.whatYoullSee}
			<h2 class="font-display text-ink mt-10 text-2xl md:text-3xl">What you'll see</h2>
			<Rule kind="thin" class="my-4" />
			<p class="text-ink mt-4 text-base leading-relaxed">{content.whatYoullSee}</p>
		{/if}

		{#if content.notableStreets.length > 0}
			<h2 class="font-display text-ink mt-10 text-2xl md:text-3xl">Notable streets</h2>
			<Rule kind="thin" class="my-4" />
			<ul class="text-ink mt-4 list-disc space-y-1 pl-5 text-base leading-relaxed">
				{#each content.notableStreets as street (street)}
					<li>{street}</li>
				{/each}
			</ul>
		{/if}

		{#if content.aboutCoverage}
			<h2 class="font-display text-ink mt-10 text-2xl md:text-3xl">About the coverage</h2>
			<Rule kind="thin" class="my-4" />
			<p class="text-ink mt-4 text-base leading-relaxed">{content.aboutCoverage}</p>
		{/if}
	</article>

	<Rule kind="thick" class="my-12" />

	<section aria-label="Cameras in {data.cityName}">
		<Kicker>Live feeds</Kicker>
		<h2 class="font-display text-ink mt-2 text-2xl md:text-3xl">
			Currently transmitting from {data.cityName}
		</h2>

		{#if data.cameras.length === 0}
			<p class="text-ink-soft mt-6 text-base leading-relaxed">
				No cameras are currently registered against this neighborhood. The upstream index may be
				rebuilding; check back in a few minutes.
			</p>
		{:else}
			<div class="mt-8 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 md:grid-cols-3">
				{#each data.cameras.slice(0, 24) as cam (cam.id)}
					<a
						href="/camera/{cam.id}"
						class="group block"
					>
						<div class="bg-ink-faded/10 border-rule aspect-video overflow-hidden border">
							<img
								src="/img-cache/{cam.id}/preview.jpg"
								alt={cam.cctv_name}
								loading="lazy"
								decoding="async"
								class="h-full w-full object-cover transition-opacity group-hover:opacity-90"
							/>
						</div>
						<h3 class="font-display text-ink group-hover:text-vermilion mt-3 text-base leading-snug transition-colors">
							{cam.cctv_name}
						</h3>
						{#if cam.address}
							<p class="text-ink-soft mt-1 text-xs leading-snug">{cam.address}</p>
						{/if}
					</a>
				{/each}
			</div>

			{#if data.totalCount > 24}
				<div class="mt-10">
					<a
						href="/?city={encodeURIComponent(data.cityName)}"
						class="text-vermilion font-mono text-xs uppercase tracking-wider underline-offset-2 hover:underline"
					>
						View all {data.totalCount.toLocaleString('en-GB')} cameras →
					</a>
				</div>
			{/if}
		{/if}
	</section>

	<Rule kind="thick" class="mt-12" />

	<footer class="mt-6">
		<Byline>
			Filed from {data.cityName} · GMT+7 · WIB · Counts refresh every 60 seconds
		</Byline>
	</footer>
</main>

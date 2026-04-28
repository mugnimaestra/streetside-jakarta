<script lang="ts">
	import '../../../app.css';
	import type { PageData } from './$types';
	import Kicker from '$lib/components/Kicker.svelte';
	import Rule from '$lib/components/Rule.svelte';
	import Byline from '$lib/components/Byline.svelte';
	import LiveBadge from '$lib/components/LiveBadge.svelte';
	import { BUILD_TIME } from '$lib/utils/dateModified';

	let { data }: { data: PageData } = $props();
	const camera = $derived(data.camera);

	let videoEl = $state<HTMLVideoElement | null>(null);
	let status = $state<'idle' | 'loading' | 'playing' | 'error'>('idle');
	let errorMsg = $state<string>('');
	let now = $state(new Date());

	const lat = $derived(typeof camera.latitude === 'string' ? parseFloat(camera.latitude) : camera.latitude);
	const lng = $derived(typeof camera.longitude === 'string' ? parseFloat(camera.longitude) : camera.longitude);

	const wibTime = $derived(
		new Intl.DateTimeFormat('en-GB', {
			hour: '2-digit',
			minute: '2-digit',
			second: '2-digit',
			timeZone: 'Asia/Jakarta',
			hour12: false
		}).format(now)
	);

	const placeLine = $derived(
		[camera.subdistrict_name, camera.district_name, camera.city_name]
			.filter(Boolean)
			.join(', ')
	);

	const filedFromText = $derived(
		camera.description?.trim()
			? camera.description
			: `A quiet transmission from ${camera.address}${camera.district_name ? `, in the ${camera.district_name} neighborhood` : ''} of ${camera.city_name}. The window holds whatever the street decides to show — traffic, weather, the slow turn of the hour.`
	);

	const speakableJsonLd = $derived({
		'@context': 'https://schema.org',
		'@type': 'WebPage',
		url: 'https://streetside.mugnimaestra.dev/camera/' + camera.id,
		dateModified: BUILD_TIME,
		speakable: {
			'@type': 'SpeakableSpecification',
			cssSelector: ['.speakable', 'h1']
		}
	});

	const cameraJsonLd = $derived({
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'BreadcrumbList',
				itemListElement: [
					{
						'@type': 'ListItem',
						position: 1,
						name: 'Streetside Jakarta',
						item: 'https://streetside.mugnimaestra.dev/'
					},
					{
						'@type': 'ListItem',
						position: 2,
						name: camera.city_name,
						item: 'https://streetside.mugnimaestra.dev/?city=' + encodeURIComponent(camera.city_name)
					},
					{
						'@type': 'ListItem',
						position: 3,
						name: camera.cctv_name,
						item: 'https://streetside.mugnimaestra.dev/camera/' + camera.id
					}
				]
			},
			{
				'@type': 'ImageObject',
				'@id': 'https://streetside.mugnimaestra.dev/camera/' + camera.id + '#image',
				contentUrl: camera.image1,
				thumbnailUrl: camera.image1,
				name: camera.cctv_name + ' — still snapshot',
				description:
					'Most recent still snapshot from the live CCTV transmission at ' +
					camera.address +
					', ' +
					camera.city_name +
					'.',
				contentLocation: {
					'@type': 'Place',
					name: camera.cctv_name,
					address: {
						'@type': 'PostalAddress',
						streetAddress: camera.address,
						addressLocality: camera.city_name,
						addressRegion: 'DKI Jakarta',
						addressCountry: 'ID'
					},
					geo: {
						'@type': 'GeoCoordinates',
						latitude: lat,
						longitude: lng
					}
				},
				creator: { '@id': 'https://streetside.mugnimaestra.dev/#organization' },
				license: 'https://creativecommons.org/licenses/by/4.0/',
				isAccessibleForFree: true
			},
			{
				'@type': 'VideoObject',
				'@id': 'https://streetside.mugnimaestra.dev/camera/' + camera.id + '#video',
				name: camera.cctv_name + ' — live transmission',
				description:
					'Live HLS video transmission from public CCTV camera at ' +
					camera.address +
					', ' +
					camera.city_name +
					', Jakarta.',
				thumbnailUrl: camera.image1,
				uploadDate: new Date().toISOString().split('T')[0],
				contentUrl: camera.hls,
				isLiveBroadcast: true,
				isAccessibleForFree: true,
				interactionStatistic: {
					'@type': 'InteractionCounter',
					interactionType: { '@type': 'WatchAction' },
					userInteractionCount: camera.view_count
				},
				contentLocation: {
					'@type': 'Place',
					name: camera.cctv_name,
					geo: { '@type': 'GeoCoordinates', latitude: lat, longitude: lng }
				}
			},
			{
				'@type': 'Place',
				'@id': 'https://streetside.mugnimaestra.dev/camera/' + camera.id + '#place',
				name: camera.cctv_name,
				address: {
					'@type': 'PostalAddress',
					streetAddress: camera.address,
					addressLocality: camera.city_name,
					addressRegion: 'DKI Jakarta',
					addressCountry: 'ID'
				},
				geo: { '@type': 'GeoCoordinates', latitude: lat, longitude: lng },
				containedInPlace: {
					'@type': 'City',
					name: 'Jakarta',
					address: { '@type': 'PostalAddress', addressCountry: 'ID' }
				}
			}
		]
	});

	$effect(() => {
		const t = setInterval(() => (now = new Date()), 1000);
		return () => clearInterval(t);
	});

	$effect(() => {
		if (!videoEl || !camera?.hls) return;
		const video = videoEl;
		const src = camera.hls;
		status = 'loading';
		errorMsg = '';

		let cleanup = () => {};

		(async () => {
			try {
				const HlsMod = await import('hls.js');
				const Hls = HlsMod.default;

				if (Hls.isSupported()) {
					const hls = new Hls({ enableWorker: true, lowLatencyMode: true });
					hls.loadSource(src);
					hls.attachMedia(video);
					hls.on(Hls.Events.MANIFEST_PARSED, () => {
						video.play().catch(() => {});
						status = 'playing';
					});
					hls.on(Hls.Events.ERROR, (_e, data) => {
						if (data.fatal) {
							status = 'error';
							errorMsg = `${data.type}: ${data.details}`;
						}
					});
					cleanup = () => hls.destroy();
				} else {
					// Native HLS (Safari)
					video.src = src;
					video.addEventListener('loadedmetadata', () => {
						video.play().catch(() => {});
						status = 'playing';
					});
					video.addEventListener('error', () => {
						status = 'error';
						errorMsg = 'Native HLS playback error';
					});
					cleanup = () => {
						video.removeAttribute('src');
						video.load();
					};
				}
			} catch (err) {
				status = 'error';
				errorMsg = err instanceof Error ? err.message : String(err);
			}
		})();

		return () => cleanup();
	});
</script>

<svelte:head>
	<title>{camera.cctv_name} — Live CCTV · Streetside Jakarta</title>
	<meta
		name="description"
		content="Live HLS video from {camera.cctv_name}, a public CCTV camera at {camera.address}, {camera.city_name}, Jakarta. {camera.view_count.toLocaleString()} viewers."
	/>
	<link rel="canonical" href="https://streetside.mugnimaestra.dev/camera/{camera.id}" />
	<meta property="og:type" content="video.other" />
	<meta property="og:url" content="https://streetside.mugnimaestra.dev/camera/{camera.id}" />
	<meta property="og:title" content="{camera.cctv_name} — Live CCTV, Jakarta" />
	<meta property="og:description" content="Live transmission from {camera.address}, {camera.city_name}." />
	<meta property="og:site_name" content="Streetside Jakarta" />
	<meta property="og:locale" content="en_GB" />
	<meta property="og:image" content="https://streetside.mugnimaestra.dev/img-cache/{camera.id}/preview.jpg" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="{camera.cctv_name} — Live CCTV" />
	<meta name="twitter:description" content="Live transmission from {camera.address}, {camera.city_name}." />
	<meta name="twitter:image" content="https://streetside.mugnimaestra.dev/img-cache/{camera.id}/preview.jpg" />
	<meta name="geo.position" content="{lat};{lng}" />
	<meta name="geo.placename" content="{camera.city_name}, Jakarta" />
	<meta name="geo.region" content="ID-JK" />
	<meta name="ICBM" content="{lat}, {lng}" />
	{@html `<script type="application/ld+json">${JSON.stringify(cameraJsonLd)}</script>`}
	{@html `<script type="application/ld+json">${JSON.stringify(speakableJsonLd)}</script>`}
</svelte:head>

<main class="mx-auto max-w-5xl px-4 py-8 md:py-12">
	<!-- Breadcrumb -->
	<div class="mb-8">
		<a href="/" class="hover:text-vermilion transition-colors">
			<Kicker>← Back to Index</Kicker>
		</a>
	</div>

	<!-- Editorial header -->
	<header>
		<Kicker>Live transmission · {camera.city_name}</Kicker>
		<h1 class="headline mt-3 text-4xl md:text-6xl">{camera.cctv_name}</h1>
		<div class="mt-3">
			<Byline>{placeLine}</Byline>
		</div>
	</header>

	<Rule kind="thin" />

	<!-- Player frame -->
	<figure class="bg-midnight">
		<!-- svelte-ignore a11y_media_has_caption -->
		<video
			bind:this={videoEl}
			controls
			autoplay
			muted
			playsinline
			poster={camera.image1}
			aria-label="Live CCTV stream from {camera.cctv_name}"
			class="aspect-video w-full bg-black object-contain"
		></video>

		<!-- Meta strip on midnight -->
		<figcaption
			class="font-mono text-paper/80 grid grid-cols-3 items-center gap-2 px-4 py-3 text-xs"
		>
			<div class="flex items-center gap-2">
				<LiveBadge />
				<span role="status" aria-live="polite">
					{#if status === 'error'}
						<span class="text-vermilion-soft ml-2 normal-case">· {errorMsg}</span>
					{/if}
				</span>
			</div>
			<div class="text-paper/60 text-center tracking-wider uppercase">
				{camera.view_count.toLocaleString()} viewers
			</div>
			<div class="text-paper/80 text-right tabular-nums">
				{wibTime} <span class="text-paper/50">WIB</span>
			</div>
		</figcaption>
	</figure>

	<Rule kind="thin" />

	<!-- Article-style metadata grid -->
	<section class="grid grid-cols-1 gap-10 md:grid-cols-[1.6fr_1fr] md:gap-14">
		<!-- LEFT: editorial body -->
		<article>
			<Kicker>Filed from</Kicker>
			<p class="dropcap speakable text-ink mt-4 text-base leading-relaxed">
				{filedFromText}
			</p>
		</article>

		<!-- RIGHT: vitals sidebar -->
		<aside class="border-rule md:border-l md:pl-10">
			<Kicker>The Vitals</Kicker>
			<dl class="mt-4">
				<dt class="kicker">Coordinates</dt>
				<dd class="text-ink mt-1 mb-4 font-mono text-sm tabular-nums">
					{lat.toFixed(5)}°, {lng.toFixed(5)}°
				</dd>

				<dt class="kicker">Address</dt>
				<dd class="text-ink mt-1 mb-4 text-sm leading-snug">
					{camera.address}
				</dd>

				<dt class="kicker">Neighborhood</dt>
				<dd class="text-ink mt-1 mb-4 text-sm">
					{camera.subdistrict_name || camera.district_name || '—'}
				</dd>

				<dt class="kicker">Status</dt>
				<dd class="mt-1 mb-4">
					{#if camera.is_enabled !== false && camera.is_enabled !== 0}
						<LiveBadge />
					{:else}
						<span class="text-ink-faded font-mono text-xs tracking-wider uppercase">Off air</span>
					{/if}
				</dd>

				<dt class="kicker">Total views</dt>
				<dd class="text-ink mt-1 mb-4 font-mono text-sm tabular-nums">
					{camera.view_count.toLocaleString()}
				</dd>
			</dl>
		</aside>
	</section>

	<Rule kind="thick" />

	<!-- Footer note -->
	<p class="text-ink-faded text-center text-sm italic">
		Streams refresh every few seconds. If the window is dark, the camera may be temporarily off-air.
	</p>
</main>

<script lang="ts">
	import '../../app.css';
	import type { PageData } from './$types';
	import { haversine, formatDistance } from '$lib/utils/distance';
	import Kicker from '$lib/components/Kicker.svelte';
	import LiveBadge from '$lib/components/LiveBadge.svelte';
	import Rule from '$lib/components/Rule.svelte';
	import Byline from '$lib/components/Byline.svelte';

	let { data }: { data: PageData } = $props();

	type PermState = 'prompt' | 'requesting' | 'granted' | 'denied';

	let coords = $state<{ lat: number; lng: number } | null>(null);
	let error = $state<string | null>(null);
	let technicalDetail = $state<string | null>(null);
	let permissionState = $state<PermState>('prompt');

	const geolocationSupported =
		typeof navigator !== 'undefined' && 'geolocation' in navigator;

	function requestLocation() {
		if (!geolocationSupported) {
			error = 'Geolocation is not supported in this browser.';
			technicalDetail = 'navigator.geolocation is undefined in this environment.';
			return;
		}
		error = null;
		technicalDetail = null;
		permissionState = 'requesting';
		navigator.geolocation.getCurrentPosition(
			(pos) => {
				coords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
				permissionState = 'granted';
			},
			(err) => {
				technicalDetail = err.message || `Geolocation error code ${err.code}`;
				if (err.code === err.PERMISSION_DENIED) {
					permissionState = 'denied';
					error = "We couldn't read your location.";
				} else if (err.code === err.POSITION_UNAVAILABLE) {
					permissionState = 'prompt';
					error = "Your device couldn't determine where you are.";
				} else if (err.code === err.TIMEOUT) {
					permissionState = 'prompt';
					error = 'That took too long. Your signal might be weak.';
				} else {
					permissionState = 'prompt';
					error = 'Unable to get your location.';
				}
			},
			{ enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
		);
	}

	function refresh() {
		coords = null;
		requestLocation();
	}

	const ranked = $derived.by(() => {
		if (!coords) return [];
		const { lat, lng } = coords;
		return data.cameras
			.map((cam) => {
				const cLat =
					typeof cam.latitude === 'string' ? parseFloat(cam.latitude) : cam.latitude;
				const cLng =
					typeof cam.longitude === 'string' ? parseFloat(cam.longitude) : cam.longitude;
				return { cam, km: haversine(lat, lng, cLat, cLng) };
			})
			.sort((a, b) => a.km - b.km)
			.slice(0, 20);
	});

	let failedImages = $state<Set<number>>(new Set());
	function markFailed(id: number) {
		failedImages = new Set(failedImages).add(id);
	}
</script>

<svelte:head>
	<title>Nearby — Streetside Jakarta</title>
	<meta name="description" content="Find the public CCTV street cameras nearest your location in Jakarta, ranked by walking distance. Personalized via your browser's geolocation." />
	<link rel="canonical" href="https://streetside.mugnimaestra.dev/nearby" />
	<meta name="robots" content="index,follow" />
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://streetside.mugnimaestra.dev/nearby" />
	<meta property="og:title" content="Nearby — Streetside Jakarta" />
	<meta property="og:description" content="The street, where you are. Twenty Jakarta CCTV cameras nearest your location." />
	<meta property="og:site_name" content="Streetside Jakarta" />
	<meta property="og:locale" content="en_GB" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="Nearby — Streetside Jakarta" />
	<meta name="twitter:description" content="The street, where you are." />
</svelte:head>

<main class="mx-auto max-w-5xl px-6 py-16">
	{#if data.error}
		<div class="mb-10 border border-vermilion bg-vermilion-soft/30 px-4 py-3">
			<Kicker class="text-vermilion">Wire trouble</Kicker>
			<p class="mt-1 font-display italic text-ink">{data.error}</p>
		</div>
	{/if}

	{#if !coords && permissionState === 'prompt' && !error}
		<!-- STATE A: Initial -->
		<section class="mx-auto max-w-2xl py-20 text-center">
			<Kicker>Personalized</Kicker>
			<h1 class="headline mt-4 text-5xl md:text-6xl">
				The street, where you are.
			</h1>
			<p class="mx-auto mt-6 max-w-xl font-body text-lg italic leading-relaxed text-ink-soft">
				Allow Streetside a brief glimpse of your location, and we'll surface the
				cameras nearest you, ranked by walking distance.
			</p>
			<div class="mt-10">
				<button
					type="button"
					onclick={requestLocation}
					class="bg-vermilion text-paper px-8 py-3 font-mono uppercase tracking-wider text-sm hover:bg-ink transition"
				>
					Locate me
				</button>
			</div>
			<p class="mt-6 font-body text-sm italic text-ink-faded">
				You can revoke this permission anytime in your browser.
			</p>
			{#if !geolocationSupported}
				<p class="mt-4 font-mono text-xs uppercase tracking-wider text-ink-faded">
					Geolocation API not detected
				</p>
			{/if}
		</section>
	{:else if permissionState === 'requesting'}
		<!-- STATE B: Requesting -->
		<section class="mx-auto max-w-2xl py-24 text-center">
			<Kicker>Triangulating</Kicker>
			<p class="font-display mt-4 text-3xl text-ink-soft">
				Asking your browser nicely…
			</p>
			<div class="mt-8 flex justify-center">
				<span class="live-dot" aria-hidden="true"></span>
			</div>
		</section>
	{:else if error && !coords}
		<!-- STATE C: Error -->
		<section class="mx-auto max-w-2xl py-20 text-center">
			<Kicker>No fix</Kicker>
			<p class="font-display mt-4 text-3xl text-ink">{error}</p>
			{#if technicalDetail}
				<div class="mt-3">
					<Byline>{technicalDetail}</Byline>
				</div>
			{/if}
			<div class="mt-10">
				<button
					type="button"
					onclick={requestLocation}
					class="bg-vermilion text-paper px-8 py-3 font-mono uppercase tracking-wider text-sm hover:bg-ink transition"
				>
					Try again
				</button>
			</div>
		</section>
	{:else if coords}
		<!-- STATE D: Success -->
		<section>
			<div class="flex items-start justify-between gap-6">
				<div class="flex-1">
					<Kicker>Twenty windows nearest you</Kicker>
					<h1 class="headline mt-3 text-4xl md:text-5xl">
						From your spot at
						<span class="font-mono text-vermilion text-3xl md:text-4xl">
							{coords.lat.toFixed(4)}°, {coords.lng.toFixed(4)}°
						</span>
					</h1>
					<div class="mt-3">
						<Byline>Ranked by straight-line distance · Updated when you allow it</Byline>
					</div>
				</div>
				<button
					type="button"
					onclick={refresh}
					class="shrink-0 font-mono text-xs uppercase tracking-wider text-vermilion hover:text-ink transition"
				>
					Refresh
				</button>
			</div>

			<Rule kind="thick" class="mt-8 mb-0" />

			<ul class="flex flex-col">
				{#each ranked as { cam, km }, i (cam.id)}
					{#if i === 0}
						<li class="pt-6 pb-2">
							<Kicker class="text-vermilion">Closest</Kicker>
						</li>
					{/if}
					<li class="border-b border-rule last:border-b-0">
						<a
							href={`/camera/${cam.id}`}
							class="group flex flex-col gap-4 py-6 transition hover:bg-paper-2 md:flex-row md:items-stretch md:gap-6"
						>
							<div class="aspect-video w-full shrink-0 overflow-hidden bg-paper-2 md:w-[280px]">
								{#if cam.image1 && !failedImages.has(cam.id)}
									<img
										src={cam.image1}
										alt={cam.cctv_name}
										loading="lazy"
										onerror={() => markFailed(cam.id)}
										class="h-full w-full object-cover"
									/>
								{:else}
									<div class="flex h-full w-full flex-col items-center justify-center gap-1.5 bg-paper-2 px-4 text-center">
										<span class="kicker text-ink-faded">{cam.city_name}</span>
										<span class="font-display text-base text-ink-soft leading-tight line-clamp-2">{cam.cctv_name}</span>
									</div>
								{/if}
							</div>
							<div class="flex min-w-0 flex-1 flex-col justify-center md:px-2">
								<div class="flex items-baseline justify-between gap-3 md:block">
									<Kicker>{cam.city_name}</Kicker>
									<span class="font-mono text-vermilion text-xl leading-none md:hidden">
										{formatDistance(km)}
									</span>
								</div>
								<h3 class="font-display mt-2 text-2xl leading-tight text-ink">
									{cam.cctv_name}
								</h3>
								<div class="mt-1">
									<Byline>{cam.address}</Byline>
								</div>
								<div class="mt-3 flex items-center gap-2">
									<LiveBadge />
									<span class="font-mono text-xs text-ink-faded">
										· {cam.view_count.toLocaleString()} viewers
									</span>
								</div>
							</div>
							<div class="hidden w-32 shrink-0 flex-col items-end justify-center pr-2 text-right md:flex">
								<div class="font-mono text-vermilion text-3xl leading-none">
									{formatDistance(km)}
								</div>
								<div class="mt-2 font-mono text-[10px] uppercase tracking-wider text-ink-faded">
									from your spot
								</div>
							</div>
						</a>
					</li>
				{/each}
			</ul>

			<p class="mt-10 font-body text-sm italic text-ink-faded">
				Distances are straight-line, not walking time.
			</p>
		</section>
	{/if}
</main>

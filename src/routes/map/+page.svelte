<script lang="ts">
	import type { PageData } from './$types';
	import type { CameraListItem } from '$lib/types/cctv';
	import 'maplibre-gl/dist/maplibre-gl.css';
	import Kicker from '$lib/components/Kicker.svelte';
	import Byline from '$lib/components/Byline.svelte';
	import Rule from '$lib/components/Rule.svelte';

	let { data }: { data: PageData } = $props();

	let mapContainer = $state<HTMLDivElement | null>(null);
	let map = $state<any>(null);
	let mapReady = $state(false);
	let query = $state('');
	let now = $state(new Date());

	const SOURCE_ID = 'cameras';

	const wibTime = $derived(
		new Intl.DateTimeFormat('en-GB', {
			hour: '2-digit',
			minute: '2-digit',
			timeZone: 'Asia/Jakarta'
		}).format(now)
	);

	function escapeHtml(s: string): string {
		return (s ?? '')
			.replace(/&/g, '&amp;')
			.replace(/</g, '&lt;')
			.replace(/>/g, '&gt;')
			.replace(/"/g, '&quot;')
			.replace(/'/g, '&#39;');
	}

	function camToFeature(cam: CameraListItem) {
		const lat = typeof cam.latitude === 'string' ? parseFloat(cam.latitude) : cam.latitude;
		const lng = typeof cam.longitude === 'string' ? parseFloat(cam.longitude) : cam.longitude;
		return {
			type: 'Feature' as const,
			geometry: { type: 'Point' as const, coordinates: [lng, lat] },
			properties: {
				id: cam.id,
				name: cam.cctv_name ?? '',
				city: cam.city_name ?? '',
				address: cam.address ?? '',
				image: cam.image1 ?? ''
			}
		};
	}

	function buildGeoJSON(list: CameraListItem[]) {
		const features = [];
		for (const cam of list) {
			const lat = typeof cam.latitude === 'string' ? parseFloat(cam.latitude) : cam.latitude;
			const lng = typeof cam.longitude === 'string' ? parseFloat(cam.longitude) : cam.longitude;
			if (!Number.isFinite(lat) || !Number.isFinite(lng)) continue;
			features.push(camToFeature(cam));
		}
		return { type: 'FeatureCollection' as const, features };
	}

	$effect(() => {
		const id = setInterval(() => {
			now = new Date();
		}, 30_000);
		return () => clearInterval(id);
	});

	$effect(() => {
		if (!mapContainer) return;
		let cancelled = false;
		let cleanup: (() => void) | undefined;

		(async () => {
			const maplibre = await import('maplibre-gl');
			if (cancelled || !mapContainer) return;

			// Read theme color ONCE from CSS var (avoids hard-coded hex).
			const vermilion =
				getComputedStyle(document.documentElement)
					.getPropertyValue('--vermilion')
					.trim() || '#D9321C'; // fallback only

			const m = new maplibre.Map({
				container: mapContainer,
				style: 'https://basemaps.cartocdn.com/gl/positron-gl-style/style.json',
				center: [106.8456, -6.2088],
				zoom: 11,
				attributionControl: { compact: true }
			});

			m.addControl(new maplibre.NavigationControl({ showCompass: false }), 'top-right');

			m.on('load', () => {
				m.addSource(SOURCE_ID, {
					type: 'geojson',
					data: buildGeoJSON(data.cameras),
					cluster: true,
					clusterMaxZoom: 14,
					clusterRadius: 50
				});

				// Outer halo ring for individual points (preserve editorial glow).
				m.addLayer({
					id: 'unclustered-halo',
					type: 'circle',
					source: SOURCE_ID,
					filter: ['!', ['has', 'point_count']],
					paint: {
						'circle-radius': 10,
						'circle-color': vermilion,
						'circle-opacity': 0.3
					}
				});

				// Cluster bubbles.
				m.addLayer({
					id: 'clusters',
					type: 'circle',
					source: SOURCE_ID,
					filter: ['has', 'point_count'],
					paint: {
						'circle-color': vermilion,
						'circle-stroke-color': '#ffffff',
						'circle-stroke-width': 2,
						'circle-radius': [
							'step',
							['get', 'point_count'],
							14,
							10,
							18,
							50,
							22,
							200,
							26
						]
					}
				});

				// Cluster count labels.
				m.addLayer({
					id: 'cluster-count',
					type: 'symbol',
					source: SOURCE_ID,
					filter: ['has', 'point_count'],
					layout: {
						'text-field': '{point_count_abbreviated}',
						'text-font': ['Noto Sans Regular'],
						'text-size': 11,
						'text-letter-spacing': 0.12
					},
					paint: {
						'text-color': '#ffffff'
					}
				});

				// Individual camera dots.
				m.addLayer({
					id: 'unclustered-point',
					type: 'circle',
					source: SOURCE_ID,
					filter: ['!', ['has', 'point_count']],
					paint: {
						'circle-color': vermilion,
						'circle-radius': 6,
						'circle-stroke-width': 2,
						'circle-stroke-color': '#ffffff'
					}
				});

				// --- Click: cluster expansion ---
				m.on('click', 'clusters', async (e: any) => {
					const features = m.queryRenderedFeatures(e.point, { layers: ['clusters'] });
					const clusterId = features[0]?.properties?.cluster_id;
					if (clusterId == null) return;
					const src: any = m.getSource(SOURCE_ID);
					try {
						const zoom = await src.getClusterExpansionZoom(clusterId);
						m.easeTo({ center: features[0].geometry.coordinates, zoom });
					} catch {
						/* ignore */
					}
				});

				// --- Click: individual point popup (built lazily, only on click) ---
				m.on('click', 'unclustered-point', (e: any) => {
					const f = e.features?.[0];
					if (!f) return;
					const coordinates = (f.geometry.coordinates as [number, number]).slice() as [
						number,
						number
					];
					while (Math.abs(e.lngLat.lng - coordinates[0]) > 180) {
						coordinates[0] += e.lngLat.lng > coordinates[0] ? 360 : -360;
					}
					const p = f.properties as Record<string, any>;
					const id = p.id;
					const name = String(p.name ?? '');
					const city = String(p.city ?? 'Jakarta');
					const address = String(p.address ?? '');
					const image = String(p.image ?? '');
					const thumb = image
						? `<img src="/img/${encodeURI(image)}" alt="" loading="lazy" style="display:block;width:100%;height:120px;object-fit:cover;margin:0 0 10px;border:1px solid var(--rule);" />`
						: '';
					const html = `
						<div class="streetside-pop">
							${thumb}
							<span class="kicker">${escapeHtml(city)}</span>
							<h3 class="font-display text-lg text-ink leading-tight" style="margin:6px 0 4px;">${escapeHtml(name)}</h3>
							<p class="byline" style="margin:0 0 12px;">${escapeHtml(address)}</p>
							<a href="/camera/${id}" class="streetside-pop-link">Watch this window →</a>
						</div>
					`;
					new maplibre.Popup({
						offset: 14,
						closeButton: true,
						maxWidth: '260px',
						className: 'streetside-popup'
					})
						.setLngLat(coordinates)
						.setHTML(html)
						.addTo(m);
				});

				// --- Hover cursor on both interactive layers ---
				const setPointer = () => {
					m.getCanvas().style.cursor = 'pointer';
				};
				const clearPointer = () => {
					m.getCanvas().style.cursor = '';
				};
				m.on('mouseenter', 'clusters', setPointer);
				m.on('mouseleave', 'clusters', clearPointer);
				m.on('mouseenter', 'unclustered-point', setPointer);
				m.on('mouseleave', 'unclustered-point', clearPointer);

				mapReady = true;
			});

			map = m;

			cleanup = () => {
				m.remove();
			};
		})();

		return () => {
			cancelled = true;
			mapReady = false;
			cleanup?.();
		};
	});

	// Filter via setData (debounced) — replaces 1610-element DOM display loop.
	$effect(() => {
		const q = query.trim().toLowerCase();
		if (!mapReady || !map) return;
		const handle = setTimeout(() => {
			const filtered =
				q === ''
					? data.cameras
					: data.cameras.filter((cam) => {
							const hay =
								`${cam.cctv_name ?? ''} ${cam.city_name ?? ''} ${cam.address ?? ''}`.toLowerCase();
							return hay.includes(q);
						});
			const src: any = map.getSource(SOURCE_ID);
			src?.setData(buildGeoJSON(filtered));
		}, 150);
		return () => clearTimeout(handle);
	});
</script>

<svelte:head>
	<title>The Atlas — Streetside Jakarta</title>
	<meta name="description" content="An interactive map of every public CCTV street camera in Jakarta. Pan, zoom, and click any marker to peek through the window." />
	<link rel="canonical" href="https://streetside.mugnimaestra.dev/map" />
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://streetside.mugnimaestra.dev/map" />
	<meta property="og:title" content="The Atlas — Streetside Jakarta" />
	<meta property="og:description" content="Every window on the city, mapped continuously." />
	<meta property="og:site_name" content="Streetside Jakarta" />
	<meta property="og:locale" content="en_GB" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="The Atlas — Streetside Jakarta" />
	<meta name="twitter:description" content="Every window on Jakarta, mapped continuously." />
</svelte:head>

<div class="relative h-[calc(100vh-180px)] w-full bg-paper">
	<div bind:this={mapContainer} class="absolute inset-0"></div>

	<!-- Editorial overlay panel: bottom sheet on mobile, top-left on md+ -->
	<aside
		class="fixed bottom-0 left-0 right-0 z-10 max-h-[40vh] overflow-y-auto bg-paper p-4 shadow-[0_-12px_32px_rgba(14,14,12,0.18)] border-t border-rule md:absolute md:top-4 md:left-4 md:bottom-auto md:right-auto md:w-[340px] md:max-w-[calc(100vw-2rem)] md:max-h-none md:overflow-visible md:p-6 md:border md:shadow-[0_12px_32px_rgba(14,14,12,0.18)]"
	>
		<div class="mx-auto my-2 h-1 w-12 bg-ink/20 md:hidden" aria-hidden="true"></div>
		<Kicker>The Atlas</Kicker>
		<h1 class="font-display text-3xl text-ink leading-tight mt-2">
			Every window on the city.
		</h1>
		<div class="mt-3">
			<Byline>
				{data.cameras.length.toLocaleString()} active transmissions, mapped continuously.
			</Byline>
		</div>

		<div
			class="mt-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-faded"
		>
			<span class="live-dot"></span>
			<span class="text-vermilion">LIVE</span>
			<span aria-hidden="true">·</span>
			<span>Last refreshed {wibTime} WIB</span>
		</div>

		<div class="mt-5">
			<input
				type="text"
				bind:value={query}
				aria-label="Filter cameras by neighborhood"
				placeholder="Filter by neighborhood…"
				class="w-full min-h-[44px] bg-transparent border-0 border-b border-rule pb-1.5 font-display italic text-base text-ink placeholder:text-ink-faded placeholder:italic focus:outline-none focus:border-ink"
			/>
		</div>

		<Rule kind="thin" />

		<Byline>
			Click any marker to peek at the window. Pan and zoom freely.
		</Byline>
	</aside>

	<!-- Bottom-right legend (hidden on mobile) -->
	<aside
		class="hidden md:block absolute right-4 bottom-8 z-10 bg-paper p-4 border border-rule shadow-[0_8px_24px_rgba(14,14,12,0.12)]"
	>
		<Kicker>Legend</Kicker>
		<div class="mt-3 space-y-2">
			<div class="flex items-center gap-3">
				<span
					class="legend-dot inline-block"
					aria-hidden="true"
				></span>
				<span class="font-mono text-[11px] uppercase tracking-[0.18em] text-ink">
					Live transmission
				</span>
			</div>
			<div class="flex items-center gap-3">
				<span
					class="inline-block"
					style="width:10px;height:10px;border-radius:50%;background:#b8b1a0;"
				></span>
				<span class="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-faded">
					Off-air
				</span>
			</div>
		</div>
	</aside>
</div>

<style>
	:global(.maplibregl-popup.streetside-popup .maplibregl-popup-content) {
		background: var(--paper);
		border: 1px solid var(--rule);
		border-radius: 0;
		padding: 16px;
		box-shadow: 0 8px 24px rgba(14, 14, 12, 0.12);
		font-family: var(--font-body);
		color: var(--ink);
	}
	:global(.maplibregl-popup.streetside-popup .maplibregl-popup-tip) {
		border-top-color: var(--rule);
		border-bottom-color: var(--rule);
	}
	:global(.maplibregl-popup.streetside-popup .maplibregl-popup-close-button) {
		font-family: var(--font-mono);
		color: var(--ink-faded);
		border-radius: 0;
		font-size: 18px;
		padding: 2px 8px;
	}
	:global(.maplibregl-popup.streetside-popup .maplibregl-popup-close-button:hover) {
		background: transparent;
		color: var(--vermilion);
	}
	:global(.streetside-pop .streetside-pop-link) {
		font-family: var(--font-mono);
		text-transform: uppercase;
		letter-spacing: 0.18em;
		font-size: 10px;
		color: var(--vermilion);
		border-bottom: 1px solid var(--vermilion);
		padding-bottom: 1px;
	}
	:global(.streetside-pop .streetside-pop-link:hover) {
		color: var(--ink);
		border-bottom-color: var(--ink);
	}
	.legend-dot {
		width: 10px;
		height: 10px;
		border-radius: 50%;
		background: var(--vermilion);
		box-shadow:
			0 0 0 2px color-mix(in srgb, var(--vermilion) 18%, transparent),
			0 0 0 4px color-mix(in srgb, var(--vermilion) 8%, transparent);
	}
</style>

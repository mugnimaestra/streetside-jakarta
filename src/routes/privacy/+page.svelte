<script lang="ts">
	import Kicker from '$lib/components/Kicker.svelte';
	import Rule from '$lib/components/Rule.svelte';
	import Byline from '$lib/components/Byline.svelte';
	import { formatLastUpdated } from '$lib/utils/dateModified';

	const DATE_MODIFIED = '2026-04-28';
</script>

<svelte:head>
	<title>Privacy — Streetside Jakarta</title>
	<meta name="description" content="What Streetside Jakarta collects from you (almost nothing), how geolocation is handled, and our position on the public CCTV data we surface." />
	<link rel="canonical" href="https://streetside.mugnimaestra.dev/privacy" />
	<meta property="og:type" content="article" />
	<meta property="og:url" content="https://streetside.mugnimaestra.dev/privacy" />
	<meta property="og:title" content="Privacy — Streetside Jakarta" />
	<meta property="og:description" content="No accounts, no analytics, no tracking cookies. Geolocation stays in your browser." />
	<meta property="og:site_name" content="Streetside Jakarta" />
	<meta property="og:locale" content="en_GB" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="Privacy — Streetside Jakarta" />
	<meta name="twitter:description" content="No accounts, no analytics, no tracking cookies." />
</svelte:head>

<main class="mx-auto max-w-3xl px-5 py-12 md:py-16">
	<header>
		<Kicker>Privacy & ethics</Kicker>
		<h1 class="headline mt-3 text-5xl md:text-6xl">A short, plainly-worded position.</h1>
		<div class="mt-4">
			<Byline author="Streetside Editorial" date={DATE_MODIFIED} />
		</div>
	</header>

	<Rule kind="thick" class="my-8" />

	<article>
		<p class="dropcap text-ink mt-4 text-base leading-relaxed">
			Streetside is built around a simple principle: surveillance asymmetry is bad enough already. We don't want to add to it. So this site collects, stores, and shares the absolute minimum about you — and nothing at all that we could sell, profile, or hand to a third party.
		</p>

		<Rule kind="thin" class="my-8" />

		<Kicker>What we collect</Kicker>
		<p class="text-ink mt-4 text-base leading-relaxed">
			<strong>No accounts.</strong> There is no signup, login, or user record of any kind.
		</p>
		<p class="text-ink mt-3 text-base leading-relaxed">
			<strong>No analytics.</strong> We don't run Google Analytics, Plausible, Fathom, Cloudflare Analytics, Mixpanel, Amplitude, or any equivalent. There is no tracking pixel on any page.
		</p>
		<p class="text-ink mt-3 text-base leading-relaxed">
			<strong>No cookies.</strong> The site sets no cookies. Your browser may receive cookies from third parties (see below), but Streetside itself sets none.
		</p>
		<p class="text-ink mt-3 text-base leading-relaxed">
			<strong>No advertising.</strong> No ads, no ad networks, no affiliate links, no retargeting.
		</p>

		<Rule kind="thin" class="my-8" />

		<Kicker>Geolocation on the Nearby page</Kicker>
		<p class="text-ink mt-4 text-base leading-relaxed">
			The
			<a href="/nearby" class="text-vermilion underline-offset-2 hover:underline">Nearby</a>
			page asks your browser for your latitude and longitude using the standard
			<code class="font-mono text-sm">navigator.geolocation</code>
			API. Your browser will prompt you for permission. Your coordinates are used purely to sort the camera list by straight-line distance, in your browser, on your device. They are
			<strong>never transmitted</strong> to our server, never logged, and never stored. You can revoke the permission at any time in your browser's site settings.
		</p>

		<Rule kind="thin" class="my-8" />

		<Kicker>Server logs</Kicker>
		<p class="text-ink mt-4 text-base leading-relaxed">
			Streetside is hosted on Cloudflare. Cloudflare maintains standard edge access logs (IP, user-agent, request URL, timestamp) per their
			<a href="https://www.cloudflare.com/privacypolicy/" class="text-vermilion underline-offset-2 hover:underline" rel="external">privacy policy</a>. Streetside itself does not pull, retain, analyse, or share these logs. We have no operational use for them.
		</p>

		<Rule kind="thin" class="my-8" />

		<Kicker>Third-party services</Kicker>
		<p class="text-ink mt-4 text-base leading-relaxed">
			Three external parties may receive a request from your browser when you use Streetside:
		</p>
		<ul class="text-ink mt-3 ml-5 list-disc space-y-2 text-base leading-relaxed">
			<li><strong>Cloudflare</strong> — hosts the site, the edge cache, the KV store, and the image/video proxies. Privacy policy linked above.</li>
			<li><strong>Maptiler</strong> — serves the basemap tiles on the
				<a href="/map" class="text-vermilion underline-offset-2 hover:underline">Atlas</a>
				page. Their
				<a href="https://www.maptiler.com/privacy-policy/" class="text-vermilion underline-offset-2 hover:underline" rel="external">privacy policy</a>
				governs that interaction.</li>
			<li><strong>Google Fonts</strong> — the typefaces (Fraunces, Newsreader, JetBrains Mono) are loaded from Google's CDN. Their
				<a href="https://policies.google.com/privacy" class="text-vermilion underline-offset-2 hover:underline" rel="external">privacy policy</a>
				applies.</li>
		</ul>

		<Rule kind="thin" class="my-8" />

		<Kicker>The CCTV cameras themselves</Kicker>
		<p class="text-ink mt-4 text-base leading-relaxed">
			The cameras you see on Streetside are owned and operated by the DKI Jakarta provincial government. They were installed for public safety and traffic management. Their imagery is already public — it streams openly on the government's own portals — and Streetside merely provides a more navigable index of that pre-existing public feed.
		</p>
		<p class="text-ink mt-4 text-base leading-relaxed">
			We have no editorial control over what the cameras point at, when they're online, or what they record. We do not host the video; we proxy a live HLS stream so your browser doesn't talk to the upstream directly. We retain none of the imagery.
		</p>
		<p class="text-ink mt-4 text-base leading-relaxed">
			If you operate a property visible from one of these cameras and have concerns, the camera is the government's, not ours. We would, however, be glad to remove a specific camera from our index on request — write to
			<a href="mailto:hello@streetside.mugnimaestra.dev" class="text-vermilion underline-offset-2 hover:underline">hello@streetside.mugnimaestra.dev</a>.
		</p>

		<Rule kind="thin" class="my-8" />

		<Kicker>Your rights</Kicker>
		<p class="text-ink mt-4 text-base leading-relaxed">
			Because we hold no personal data about you, the GDPR / UK GDPR / Indonesian PDP Law access, deletion, and portability requests are essentially trivial: there's nothing to access, delete, or port. If you believe we're holding something we shouldn't be, please write to us at the address above and we will investigate within seven days.
		</p>

		<Rule kind="thin" class="my-8" />

		<Kicker>Changes to this notice</Kicker>
		<p class="text-ink mt-4 text-base leading-relaxed">
			If our data practices change — for example, if we ever introduce optional analytics, or accept payments, or add user accounts — we will revise this notice and date the change clearly. The current version is the most recent.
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

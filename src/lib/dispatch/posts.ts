/**
 * Canonical manifest of Dispatch posts.
 *
 * Single source of truth for the dispatch index, the RSS feed (`/feed.xml`),
 * and (eventually) the sitemap. When you publish a new post, add an entry here
 * and create the matching `src/routes/dispatch/<slug>/+page.svelte`.
 */

export interface DispatchPost {
	slug: string;
	title: string;
	description: string;
	/** ISO 8601 date (YYYY-MM-DD or full timestamp). */
	datePublished: string;
	/** ISO 8601 date. Defaults to datePublished if never edited. */
	dateModified: string;
	/** SEO / RSS <category> keywords. First ~5 are surfaced in the feed. */
	keywords: string[];
}

export const DISPATCH_POSTS: DispatchPost[] = [
	{
		slug: 'reading-jakarta-traffic',
		title: 'How to read Jakarta traffic from a CCTV grid',
		description:
			'Brake lights, weaving motorbikes, and ghost frames — a field guide to the city in motion.',
		datePublished: '2026-04-15',
		dateModified: '2026-04-15',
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
		]
	},
	{
		slug: 'why-cameras-go-dark',
		title: 'Why cameras go dark, and what that means',
		description:
			'Network drops, privacy zones, and frozen frames — how to tell silence from absence.',
		datePublished: '2026-04-22',
		dateModified: '2026-04-22',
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
		]
	}
];

/** Posts sorted newest-first by datePublished. */
export const DISPATCH_POSTS_SORTED: DispatchPost[] = [...DISPATCH_POSTS].sort(
	(a, b) => Date.parse(b.datePublished) - Date.parse(a.datePublished)
);

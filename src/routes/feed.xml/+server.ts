import type { RequestHandler } from './$types';
import { DISPATCH_POSTS_SORTED } from '$lib/dispatch/posts';
import { BUILD_TIME } from '$lib/utils/dateModified';

const SITE = 'https://streetside.mugnimaestra.dev';

function toRFC822(iso: string): string {
	// `Date.toUTCString()` returns RFC 7231 / RFC 2822-compatible format,
	// e.g. "Mon, 28 Apr 2026 12:54:00 GMT" — accepted by all RSS readers.
	return new Date(iso).toUTCString();
}

function escapeXml(s: string): string {
	return s
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&apos;');
}

export const prerender = true;

export const GET: RequestHandler = () => {
	const items = DISPATCH_POSTS_SORTED.map(
		(p) => `
    <item>
      <title>${escapeXml(p.title)}</title>
      <link>${SITE}/dispatch/${p.slug}</link>
      <guid isPermaLink="true">${SITE}/dispatch/${p.slug}</guid>
      <description>${escapeXml(p.description)}</description>
      <pubDate>${toRFC822(p.datePublished)}</pubDate>
      <dc:creator>Mugni Hadi</dc:creator>
      ${p.keywords
				.slice(0, 5)
				.map((k) => `<category>${escapeXml(k)}</category>`)
				.join('\n      ')}
    </item>`
	).join('');

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:content="http://purl.org/rss/1.0/modules/content/">
  <channel>
    <title>Streetside Jakarta — Dispatch</title>
    <link>${SITE}/dispatch</link>
    <atom:link href="${SITE}/feed.xml" rel="self" type="application/rss+xml" />
    <description>Field notes from the Streetside Jakarta CCTV mirror — practical guides on reading public street cameras, infrastructure observations, and project updates.</description>
    <language>en</language>
    <copyright>Mugni Hadi</copyright>
    <lastBuildDate>${toRFC822(BUILD_TIME)}</lastBuildDate>
    <generator>SvelteKit + Streetside</generator>
    <image>
      <url>${SITE}/og-default.png</url>
      <title>Streetside Jakarta</title>
      <link>${SITE}</link>
      <width>1200</width>
      <height>630</height>
    </image>${items}
  </channel>
</rss>`;

	return new Response(xml, {
		headers: {
			'Content-Type': 'application/rss+xml; charset=utf-8',
			'Cache-Control': 'public, max-age=3600, s-maxage=21600, stale-while-revalidate=86400'
		}
	});
};

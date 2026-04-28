import type { RequestHandler } from './$types';
import type { CameraListItem } from '$lib/types/cctv';

const SITE = 'https://streetside.mugnimaestra.dev';
const DEFAULT_OG = SITE + '/og-default.png';

function escapeXml(s: string): string {
	return s
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&apos;');
}

interface ImageEntry {
	loc: string;
	title?: string;
	caption?: string;
}

interface UrlEntry {
	loc: string;
	priority: string;
	changefreq: string;
	image?: ImageEntry;
}

function urlBlock(u: UrlEntry, lastmod: string): string {
	const imageBlock = u.image
		? `\n\t\t<image:image>\n\t\t\t<image:loc>${escapeXml(u.image.loc)}</image:loc>${
				u.image.title
					? `\n\t\t\t<image:title>${escapeXml(u.image.title)}</image:title>`
					: ''
			}${
				u.image.caption
					? `\n\t\t\t<image:caption>${escapeXml(u.image.caption)}</image:caption>`
					: ''
			}\n\t\t</image:image>`
		: '';
	return `\t<url>\n\t\t<loc>${u.loc}</loc>\n\t\t<lastmod>${lastmod}</lastmod>\n\t\t<changefreq>${u.changefreq}</changefreq>\n\t\t<priority>${u.priority}</priority>${imageBlock}\n\t</url>`;
}

const NEIGHBORHOOD_LABELS: Record<string, string> = {
	'jakarta-pusat': 'Jakarta Pusat',
	'jakarta-selatan': 'Jakarta Selatan',
	'jakarta-barat': 'Jakarta Barat',
	'jakarta-utara': 'Jakarta Utara',
	'jakarta-timur': 'Jakarta Timur',
	'kepulauan-seribu': 'Kepulauan Seribu',
	'kota-administrasi-jakarta-pusat': 'Kota Administrasi Jakarta Pusat',
	depok: 'Depok'
};

function neighborhoodImage(slug: string): ImageEntry {
	const label = NEIGHBORHOOD_LABELS[slug] ?? slug;
	return {
		loc: DEFAULT_OG,
		title: `${label} — Streetside Jakarta`,
		caption: `Live CCTV cameras in ${label}.`
	};
}

export const GET: RequestHandler = async ({ fetch }) => {
	const today = new Date().toISOString().split('T')[0];

	let cameras: CameraListItem[] = [];
	try {
		const res = await fetch('/api/cameras');
		if (res.ok) {
			const body = (await res.json()) as { cameras?: CameraListItem[] };
			cameras = (body.cameras ?? []).filter(
				(c) =>
					c.is_enabled !== false &&
					c.is_enabled !== 0 &&
					c.id != null &&
					Number.isFinite(Number(c.id))
			);
		}
	} catch {
		// fall through with empty cameras
	}

	const staticUrls: UrlEntry[] = [
		{
			loc: SITE + '/',
			priority: '1.0',
			changefreq: 'always',
			image: {
				loc: DEFAULT_OG,
				title: 'Streetside Jakarta — Live, from the street.',
				caption: 'Live directory of Jakarta CCTV street cameras.'
			}
		},
		{
			loc: SITE + '/nearby',
			priority: '0.8',
			changefreq: 'daily',
			image: { loc: DEFAULT_OG, title: 'Streetside Jakarta', caption: 'Nearby cameras' }
		},
		{
			loc: SITE + '/map',
			priority: '0.8',
			changefreq: 'daily',
			image: { loc: DEFAULT_OG, title: 'Streetside Jakarta', caption: 'Map' }
		},
		{
			loc: SITE + '/about',
			priority: '0.5',
			changefreq: 'monthly',
			image: { loc: DEFAULT_OG, title: 'Streetside Jakarta', caption: 'About' }
		},
		{
			loc: SITE + '/data-sources',
			priority: '0.5',
			changefreq: 'monthly',
			image: { loc: DEFAULT_OG, title: 'Streetside Jakarta', caption: 'Data sources' }
		},
		{
			loc: SITE + '/privacy',
			priority: '0.3',
			changefreq: 'yearly',
			image: { loc: DEFAULT_OG, title: 'Streetside Jakarta', caption: 'Privacy' }
		},
		{
			loc: SITE + '/changes',
			priority: '0.6',
			changefreq: 'weekly',
			image: { loc: DEFAULT_OG, title: 'Streetside Jakarta', caption: 'Changelog' }
		},
		{
			loc: SITE + '/neighborhoods',
			priority: '0.7',
			changefreq: 'weekly',
			image: { loc: DEFAULT_OG, title: 'Streetside Jakarta', caption: 'Neighborhoods' }
		},
		{
			loc: SITE + '/neighborhoods/jakarta-pusat',
			priority: '0.6',
			changefreq: 'weekly',
			image: neighborhoodImage('jakarta-pusat')
		},
		{
			loc: SITE + '/neighborhoods/jakarta-selatan',
			priority: '0.6',
			changefreq: 'weekly',
			image: neighborhoodImage('jakarta-selatan')
		},
		{
			loc: SITE + '/neighborhoods/jakarta-barat',
			priority: '0.6',
			changefreq: 'weekly',
			image: neighborhoodImage('jakarta-barat')
		},
		{
			loc: SITE + '/neighborhoods/jakarta-utara',
			priority: '0.6',
			changefreq: 'weekly',
			image: neighborhoodImage('jakarta-utara')
		},
		{
			loc: SITE + '/neighborhoods/jakarta-timur',
			priority: '0.6',
			changefreq: 'weekly',
			image: neighborhoodImage('jakarta-timur')
		},
		{
			loc: SITE + '/neighborhoods/kepulauan-seribu',
			priority: '0.5',
			changefreq: 'weekly',
			image: neighborhoodImage('kepulauan-seribu')
		},
		{
			loc: SITE + '/neighborhoods/kota-administrasi-jakarta-pusat',
			priority: '0.5',
			changefreq: 'weekly',
			image: neighborhoodImage('kota-administrasi-jakarta-pusat')
		},
		{
			loc: SITE + '/neighborhoods/depok',
			priority: '0.5',
			changefreq: 'weekly',
			image: neighborhoodImage('depok')
		},
		{
			loc: SITE + '/faq',
			priority: '0.7',
			changefreq: 'monthly',
			image: { loc: DEFAULT_OG, title: 'Streetside Jakarta', caption: 'FAQ' }
		},
		{
			loc: SITE + '/how-it-works',
			priority: '0.7',
			changefreq: 'monthly',
			image: { loc: DEFAULT_OG, title: 'Streetside Jakarta', caption: 'How it works' }
		},
		{
			loc: SITE + '/api',
			priority: '0.6',
			changefreq: 'monthly',
			image: { loc: DEFAULT_OG, title: 'Streetside Jakarta', caption: 'API' }
		},
		{
			loc: SITE + '/dispatch',
			priority: '0.6',
			changefreq: 'weekly',
			image: { loc: DEFAULT_OG, title: 'Streetside Jakarta', caption: 'Dispatch' }
		},
		{
			loc: SITE + '/dispatch/reading-jakarta-traffic',
			priority: '0.5',
			changefreq: 'monthly',
			image: {
				loc: DEFAULT_OG,
				title: 'Reading Jakarta Traffic — Streetside Jakarta',
				caption: 'Dispatch: reading Jakarta traffic.'
			}
		},
		{
			loc: SITE + '/dispatch/why-cameras-go-dark',
			priority: '0.5',
			changefreq: 'monthly',
			image: {
				loc: DEFAULT_OG,
				title: 'Why Cameras Go Dark — Streetside Jakarta',
				caption: 'Dispatch: why cameras go dark.'
			}
		}
	];

	const cameraUrls: UrlEntry[] = cameras.map((c) => {
		const name = c.cctv_name ?? `Camera ${c.id}`;
		return {
			loc: `${SITE}/camera/${c.id}`,
			priority: '0.6',
			changefreq: 'daily',
			image: {
				loc: `${SITE}/img-cache/${c.id}/preview.jpg`,
				title: name,
				caption: `Live stream from ${name}.`
			}
		};
	});

	const urls = [...staticUrls, ...cameraUrls].map((u) => urlBlock(u, today)).join('\n');

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls}
</urlset>`;

	return new Response(xml, {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8',
			'Cache-Control': 'public, max-age=3600, s-maxage=21600, stale-while-revalidate=86400'
		}
	});
};

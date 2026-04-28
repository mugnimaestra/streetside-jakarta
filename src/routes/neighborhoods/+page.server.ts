import type { PageServerLoad } from './$types';
import type { CameraListItem } from '$lib/types/cctv';

const SLUG_MAP: Record<string, string> = {
	'Jakarta Pusat': 'jakarta-pusat',
	'Jakarta Selatan': 'jakarta-selatan',
	'Jakarta Barat': 'jakarta-barat',
	'Jakarta Utara': 'jakarta-utara',
	'Jakarta Timur': 'jakarta-timur',
	'Kepulauan Seribu': 'kepulauan-seribu',
	'Kota Administrasi Jakarta Pusat': 'kota-administrasi-jakarta-pusat',
	Depok: 'depok'
};

const DESCRIPTIONS: Record<string, string> = {
	'jakarta-pusat':
		'The administrative core — Monas, Sudirman, the ministries. Dense traffic, dense politics.',
	'jakarta-selatan':
		'Senayan, Kemang, Pondok Indah. The cosmopolitan south, where the city eats and drinks.',
	'jakarta-barat':
		'Kota Tua, Glodok, Tanjung Duren. Old Jakarta meets the western expansion.',
	'jakarta-utara':
		'Ancol, Tanjung Priok, the seaward edge. Port logistics and reclaimed coastline.',
	'jakarta-timur':
		'Cawang, Cakung, the Jagorawi gateway. Industrial sprawl into the sunrise.',
	'kepulauan-seribu':
		"The Thousand Islands archipelago — Jakarta's distant marine outpost north of the bay.",
	'kota-administrasi-jakarta-pusat':
		'The formal administrative subdivision — overlap with Jakarta Pusat coverage.',
	depok: 'Just south of the city limits, where the universities and Margonda begin.'
};

function toSlug(name: string): string {
	if (SLUG_MAP[name]) return SLUG_MAP[name];
	return name
		.toLowerCase()
		.trim()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '');
}

export const load: PageServerLoad = async ({ fetch }) => {
	const res = await fetch('/api/cameras');
	const data = (await res.json()) as { cameras: CameraListItem[] };
	const cameras = data.cameras ?? [];

	const counts = new Map<string, { name: string; count: number }>();
	for (const cam of cameras) {
		const name = cam.city_name;
		if (!name) continue;
		const slug = toSlug(name);
		const existing = counts.get(slug);
		if (existing) existing.count += 1;
		else counts.set(slug, { name, count: 1 });
	}

	const neighborhoods = Array.from(counts.entries())
		.map(([slug, { name, count }]) => ({
			slug,
			name,
			count,
			description: DESCRIPTIONS[slug] ?? ''
		}))
		.sort((a, b) => b.count - a.count);

	return { neighborhoods };
};

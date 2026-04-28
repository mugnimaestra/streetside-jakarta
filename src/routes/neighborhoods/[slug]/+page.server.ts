import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import type { CameraListItem } from '$lib/types/cctv';

const SLUG_TO_CITY: Record<string, string> = {
	'jakarta-pusat': 'Jakarta Pusat',
	'jakarta-selatan': 'Jakarta Selatan',
	'jakarta-barat': 'Jakarta Barat',
	'jakarta-utara': 'Jakarta Utara',
	'jakarta-timur': 'Jakarta Timur',
	'kepulauan-seribu': 'Kepulauan Seribu',
	'kota-administrasi-jakarta-pusat': 'Kota Administrasi Jakarta Pusat',
	depok: 'Depok'
};

export const load: PageServerLoad = async ({ params, fetch }) => {
	const { slug } = params;
	const cityName = SLUG_TO_CITY[slug];
	if (!cityName) {
		throw error(404, `Unknown neighborhood: ${slug}`);
	}

	const res = await fetch('/api/cameras');
	if (!res.ok) {
		throw error(502, 'Could not load camera index');
	}
	const data = (await res.json()) as { cameras: CameraListItem[] };
	const all = data.cameras ?? [];
	const cameras = all.filter((c) => c.city_name === cityName);

	return {
		slug,
		cityName,
		cameras,
		totalCount: cameras.length
	};
};

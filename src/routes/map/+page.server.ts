import type { PageServerLoad } from './$types';
import type { CameraListItem } from '$lib/types/cctv';

export const load: PageServerLoad = async ({ fetch }) => {
	const res = await fetch('/api/cameras');
	if (!res.ok) {
		return { cameras: [] as CameraListItem[] };
	}
	const body = (await res.json()) as { cameras: CameraListItem[] };
	const cameras = (body.cameras ?? []).filter((c) => {
		const lat = typeof c.latitude === 'string' ? parseFloat(c.latitude) : c.latitude;
		const lng = typeof c.longitude === 'string' ? parseFloat(c.longitude) : c.longitude;
		const enabled = typeof c.is_enabled === 'number' ? c.is_enabled === 1 : !!c.is_enabled;
		return enabled && Number.isFinite(lat) && Number.isFinite(lng) && lat !== 0 && lng !== 0;
	});
	return { cameras };
};

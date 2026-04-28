import type { PageServerLoad } from './$types';
import type { CameraListItem } from '$lib/types/cctv';

/**
 * Server-side preload of ALL valid cameras (with coordinates + enabled).
 * Distance ranking happens client-side after the user grants geolocation.
 */
export const load: PageServerLoad = async ({ fetch }) => {
	try {
		const res = await fetch('/api/cameras');
		if (!res.ok) {
			return { cameras: [] as CameraListItem[], error: `Failed to load cameras (${res.status})` };
		}
		const json = (await res.json()) as { cameras?: CameraListItem[] };
		const all = json.cameras ?? [];
		const cameras = all.filter((c) => {
			if (c.is_enabled === false || c.is_enabled === 0) return false;
			const lat = typeof c.latitude === 'string' ? parseFloat(c.latitude) : c.latitude;
			const lng = typeof c.longitude === 'string' ? parseFloat(c.longitude) : c.longitude;
			return Number.isFinite(lat) && Number.isFinite(lng) && (lat !== 0 || lng !== 0);
		});
		return { cameras, error: null as string | null };
	} catch (err) {
		return {
			cameras: [] as CameraListItem[],
			error: err instanceof Error ? err.message : 'Unknown error loading cameras'
		};
	}
};

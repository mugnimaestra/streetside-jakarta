import type { PageServerLoad } from './$types';
import type { CameraListItem } from '$lib/types/cctv';

export const load: PageServerLoad = async ({ fetch }) => {
	const res = await fetch('/api/cameras');
	if (!res.ok) {
		return { cameras: [] as CameraListItem[], error: `Failed: ${res.status}` };
	}
	const body = (await res.json()) as { cameras: CameraListItem[] };
	const all = body.cameras ?? [];
	const cameras = all.filter(
		(c) =>
			c.is_enabled !== false &&
			c.is_enabled !== 0 &&
			c.latitude != null &&
			c.longitude != null &&
			String(c.latitude) !== '' &&
			String(c.longitude) !== ''
	);
	return { cameras };
};

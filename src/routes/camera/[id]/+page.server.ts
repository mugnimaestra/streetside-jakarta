import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import type { CameraDetail } from '$lib/types/cctv';

export const load: PageServerLoad = async ({ fetch, params }) => {
	const res = await fetch(`/api/cameras/${params.id}`);
	if (!res.ok) {
		throw error(res.status, `Failed to load camera: ${res.status}`);
	}
	const camera = (await res.json()) as CameraDetail;
	return { camera };
};

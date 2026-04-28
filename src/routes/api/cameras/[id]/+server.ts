import { json, error } from '@sveltejs/kit';
import { molecoolFetch, sanitizeCamera } from '$lib/server/molecool';
import type { CameraDetailResponse } from '$lib/types/cctv';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ params }) => {
	const { id } = params;
	if (!id) throw error(400, 'Missing id');

	const res = await molecoolFetch(`/api/cctv/${encodeURIComponent(id)}`);
	if (!res.ok) {
		const text = await res.text();
		throw error(res.status, `Molecool detail failed: ${text}`);
	}

	const body = (await res.json()) as CameraDetailResponse;
	if (!body.data) throw error(502, 'Molecool detail returned no data');

	const sanitized = sanitizeCamera(body.data as unknown as Record<string, unknown>);
	return json(sanitized);
};

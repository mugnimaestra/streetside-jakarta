import { json, error } from '@sveltejs/kit';
import {
	fetchAndSanitizeCameras,
	CAMERAS_KV_KEY,
	CAMERAS_KV_TTL_SECONDS
} from '$lib/server/cameras';
import type { CameraListItem } from '$lib/types/cctv';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ platform }) => {
	const kv = platform?.env?.CACHE;

	// 1. Try KV — shared across all isolates, survives cold starts
	if (kv) {
		try {
			const cached = (await kv.get(CAMERAS_KV_KEY, 'json')) as
				| CameraListItem[]
				| null;
			if (cached && Array.isArray(cached) && cached.length > 0) {
				return json(
					{ cameras: cached },
					{
						headers: {
							'Cache-Control': 'public, max-age=60',
							'X-Cache': 'KV-HIT'
						}
					}
				);
			}
		} catch {
			// KV read failure → fall through to upstream
		}
	}

	// 2. Cache miss — fetch + sanitize from upstream (the slow path)
	let cameras: CameraListItem[];
	try {
		cameras = await fetchAndSanitizeCameras();
	} catch (e) {
		throw error(502, e instanceof Error ? e.message : 'upstream failed');
	}

	// 3. Write back to KV without blocking the response
	if (kv) {
		const writePromise = kv.put(CAMERAS_KV_KEY, JSON.stringify(cameras), {
			expirationTtl: CAMERAS_KV_TTL_SECONDS
		});
		if (platform?.ctx?.waitUntil) {
			platform.ctx.waitUntil(writePromise);
		} else {
			// Best-effort fire-and-forget if no execution context
			void writePromise.catch(() => {});
		}
	}

	return json(
		{ cameras },
		{
			headers: {
				'Cache-Control': 'public, max-age=60',
				'X-Cache': 'MISS'
			}
		}
	);
};

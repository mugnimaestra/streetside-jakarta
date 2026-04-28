// =============================================================================
// Manual / cron-triggered cache warm-up endpoint
// =============================================================================
// Hit this URL to force a fresh upstream fetch and KV write. Intended for:
//   1. Manual warm-up immediately after deploy
//   2. External cron (Cloudflare Cron Trigger calling fetch(), or any uptime
//      monitor pinging this URL every few minutes)
//
// Protected by a shared secret in the `key` query param.
// Example: GET /internal/refresh?key=$REFRESH_SECRET
// =============================================================================

import { json, error } from '@sveltejs/kit';
import {
	fetchAndSanitizeCameras,
	CAMERAS_KV_KEY,
	CAMERAS_KV_TTL_SECONDS
} from '$lib/server/cameras';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ platform, url }) => {
	const refreshSecret = platform?.env?.REFRESH_SECRET as string | undefined;
	if (!refreshSecret) {
		throw error(500, 'REFRESH_SECRET not configured');
	}
	if (url.searchParams.get('key') !== refreshSecret) {
		throw error(403, 'forbidden');
	}

	const kv = platform?.env?.CACHE;
	if (!kv) {
		throw error(500, 'KV binding CACHE not available');
	}

	const started = Date.now();
	const cameras = await fetchAndSanitizeCameras();
	const fetchedAt = Date.now();

	await kv.put(CAMERAS_KV_KEY, JSON.stringify(cameras), {
		expirationTtl: CAMERAS_KV_TTL_SECONDS
	});

	return json({
		ok: true,
		count: cameras.length,
		upstream_ms: fetchedAt - started,
		total_ms: Date.now() - started,
		ttl_seconds: CAMERAS_KV_TTL_SECONDS,
		ts: Date.now()
	});
};

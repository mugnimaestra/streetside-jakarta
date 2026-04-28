// =============================================================================
// Camera list fetcher + sanitizer (server-only)
// =============================================================================
// Extracted so both /api/cameras (user-facing) and /internal/refresh (cron/manual
// pre-warm) share the exact same upstream-fetch + sanitization logic.
// =============================================================================

import { molecoolFetch, sanitizeCamera } from './molecool';
import type { CameraListItem, CameraListResponse } from '$lib/types/cctv';

export const CAMERAS_KV_KEY = 'cameras:v1';
// 10 min — cron / manual refresh should land well inside this window
export const CAMERAS_KV_TTL_SECONDS = 600;

/**
 * Fetch the full camera list from upstream and sanitize each entry.
 * Throws on non-2xx upstream response.
 */
export async function fetchAndSanitizeCameras(): Promise<CameraListItem[]> {
	const res = await molecoolFetch('/api/v1/cctv');
	if (!res.ok) {
		const text = await res.text();
		throw new Error(`Molecool list failed (${res.status}): ${text}`);
	}

	const body = (await res.json()) as CameraListResponse;
	const rawCameras = body.data ?? [];
	return rawCameras.map((cam) =>
		sanitizeCamera(cam as unknown as Record<string, unknown>)
	) as unknown as CameraListItem[];
}

import { TAG_TO_HOST } from '$lib/server/molecool';
import type { RequestHandler } from './$types';

// 1x1 transparent PNG (~70 bytes) used as fallback when upstream image fails.
// Avoids broken-image icon and prevents tanking the homepage caching.
const TRANSPARENT_PNG = new Uint8Array([
	0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00, 0x00, 0x0d, 0x49, 0x48, 0x44, 0x52,
	0x00, 0x00, 0x00, 0x01, 0x00, 0x00, 0x00, 0x01, 0x08, 0x06, 0x00, 0x00, 0x00, 0x1f, 0x15, 0xc4,
	0x89, 0x00, 0x00, 0x00, 0x0d, 0x49, 0x44, 0x41, 0x54, 0x78, 0x9c, 0x63, 0x00, 0x01, 0x00, 0x00,
	0x05, 0x00, 0x01, 0x0d, 0x0a, 0x2d, 0xb4, 0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4e, 0x44, 0xae,
	0x42, 0x60, 0x82
]);

const STRIP_HEADERS = new Set([
	'server',
	'x-powered-by',
	'set-cookie',
	'via',
	'x-served-by',
	'x-cache',
	'x-cache-hits',
	'x-amz-cf-id',
	'x-amz-cf-pop'
]);

function fallback(): Response {
	return new Response(TRANSPARENT_PNG, {
		status: 200,
		headers: {
			'Content-Type': 'image/png',
			'Cache-Control': 'no-store'
		}
	});
}

export const GET: RequestHandler = async ({ params, url, fetch }) => {
	const path = params.path;
	if (!path) return fallback();

	// First path segment is an opaque tag identifying the upstream host.
	const slash = path.indexOf('/');
	if (slash < 1) return fallback();
	const tag = path.slice(0, slash);
	const rest = path.slice(slash + 1);
	const host = TAG_TO_HOST[tag];
	if (!host) return fallback();

	const upstream = `${host}/${rest}${url.search}`;

	let res: Response;
	try {
		res = await fetch(upstream, { method: 'GET' });
	} catch {
		return fallback();
	}

	if (!res.ok) return fallback();

	const headers = new Headers();
	const ct = res.headers.get('content-type') ?? 'image/jpeg';
	headers.set('Content-Type', ct);
	headers.set('Cache-Control', 'public, max-age=60');

	for (const [k, v] of res.headers.entries()) {
		if (STRIP_HEADERS.has(k.toLowerCase())) continue;
		if (['content-type', 'cache-control', 'content-length'].includes(k.toLowerCase())) continue;
		headers.set(k, v);
	}

	return new Response(res.body, { status: res.status, headers });
};

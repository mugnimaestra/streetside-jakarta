import { error } from '@sveltejs/kit';
import { TAG_TO_HOST } from '$lib/server/molecool';
import type { RequestHandler } from './$types';

const STRIP_HEADERS = new Set([
	'server',
	'x-powered-by',
	'set-cookie',
	'via',
	'x-served-by',
	'x-cache',
	'x-cache-hits',
	'x-amz-cf-id',
	'x-amz-cf-pop',
	'access-control-allow-origin'
]);

const ABSOLUTE_UPSTREAM_RE = /https:\/\/([a-z0-9-]+)\.molecool\.id\//gi;
const SUB_TO_TAG: Record<string, string> = { cctv: 'a', cctv2: 'b' };

function copyHeaders(src: Response, target: Headers): void {
	for (const [k, v] of src.headers.entries()) {
		const lk = k.toLowerCase();
		if (STRIP_HEADERS.has(lk)) continue;
		if (['content-type', 'cache-control', 'content-length'].includes(lk)) continue;
		target.set(k, v);
	}
}

export const GET: RequestHandler = async ({ params, url, fetch }) => {
	const path = params.path;
	if (!path) throw error(404, 'missing path');

	const slash = path.indexOf('/');
	if (slash < 1) throw error(404, 'bad path');
	const tag = path.slice(0, slash);
	const rest = path.slice(slash + 1);
	const host = TAG_TO_HOST[tag];
	if (!host) throw error(404, 'unknown host tag');

	const upstream = `${host}/${rest}${url.search}`;

	const res = await fetch(upstream, { method: 'GET' });
	if (!res.ok) throw error(res.status, `upstream ${res.status}`);

	const upstreamCt = res.headers.get('content-type') ?? '';
	const isPlaylist =
		upstreamCt.includes('application/vnd.apple.mpegurl') ||
		upstreamCt.includes('application/x-mpegurl') ||
		path.toLowerCase().endsWith('.m3u8');

	if (isPlaylist) {
		const text = await res.text();
		// Defensive rewrite: any absolute upstream URL inside the playlist
		// is rewritten to our /stream/<tag>/ proxy. Relative segment paths
		// resolve against the current /stream/<tag>/.../ URL automatically.
		const rewritten = text.replace(ABSOLUTE_UPSTREAM_RE, (_full, sub: string) => {
			const t = SUB_TO_TAG[sub.toLowerCase()] ?? 'a';
			return `/stream/${t}/`;
		});

		const headers = new Headers();
		headers.set('Content-Type', 'application/vnd.apple.mpegurl');
		headers.set('Cache-Control', 'no-store');
		headers.set('Access-Control-Allow-Origin', '*');
		copyHeaders(res, headers);

		return new Response(rewritten, { status: 200, headers });
	}

	// Streaming pass-through for .ts segments (and anything else binary).
	const headers = new Headers();
	headers.set('Content-Type', upstreamCt || 'video/mp2t');
	headers.set('Cache-Control', 'public, max-age=10');
	headers.set('Access-Control-Allow-Origin', '*');
	copyHeaders(res, headers);

	return new Response(res.body, { status: res.status, headers });
};

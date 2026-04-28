// =============================================================================
// Molecool API client — server-only
// =============================================================================
// Anonymous JWT acquisition + caching, plus authenticated request helper.
// All required X-* headers automatically injected. Retries once on 401.
// =============================================================================

import { decodeJwt } from 'jose';

export const MOLECOOL_API = 'https://serve02.molecool.id';
export const MOLECOOL_STREAM_HOST = 'https://cctv.molecool.id';
function getClientSecret(): string {
	const secret = process.env.MOLECOOL_CLIENT_SECRET;
	if (!secret) {
		throw new Error(
			'MOLECOOL_CLIENT_SECRET is not set. Configure via `wrangler secret put MOLECOOL_CLIENT_SECRET`.'
		);
	}
	return secret;
}

// ---------------------------------------------------------------------------
// Camera response sanitizer
// ---------------------------------------------------------------------------
// Strips upstream host references and unsupported protocol URLs so browser
// clients only see our own proxy paths (/img/... and /stream/...).
// ---------------------------------------------------------------------------

const STREAM_HOST_RE = /^https:\/\/([a-z0-9-]+)\.molecool\.id\//i;

// Map upstream subdomain -> opaque single-char prefix used in our public URL.
// Keeps the upstream hostname out of the browser entirely while still letting
// the proxy route back to the correct origin.
const SUB_TO_TAG: Record<string, string> = {
	cctv: 'a',
	cctv2: 'b'
};

// Reverse lookup for the proxy routes.
export const TAG_TO_HOST: Record<string, string> = {
	a: 'https://cctv.molecool.id',
	b: 'https://cctv2.molecool.id'
};

function rewriteHost(value: unknown, prefix: '/img/' | '/stream/'): unknown {
	if (typeof value !== 'string') return value;
	const m = value.match(STREAM_HOST_RE);
	if (!m) return value;
	const sub = m[1].toLowerCase();
	const tag = SUB_TO_TAG[sub] ?? 'a';
	return value.replace(STREAM_HOST_RE, `${prefix}${tag}/`);
}

export function sanitizeCamera<T extends Record<string, unknown>>(cam: T): T {
	if (!cam || typeof cam !== 'object') return cam;
	// Strip upstream-identifying fields
	delete (cam as Record<string, unknown>).shareable_url;
	delete (cam as Record<string, unknown>).rtmp;
	delete (cam as Record<string, unknown>).rtsp;
	// Rewrite image URLs to our /img/ proxy
	if ('image1' in cam) (cam as Record<string, unknown>).image1 = rewriteHost(cam.image1, '/img/');
	if ('image2' in cam) (cam as Record<string, unknown>).image2 = rewriteHost(cam.image2, '/img/');
	// Rewrite HLS URL to our /stream/ proxy
	if ('hls' in cam) (cam as Record<string, unknown>).hls = rewriteHost(cam.hls, '/stream/');
	return cam;
}

/** Required headers for every Molecool REST call (except /api/token which omits Authorization). */
export const MOLECOOL_HEADERS: Record<string, string> = {
	Accept: 'application/json',
	'Content-Type': 'application/json',
	'User-Agent': 'okhttp/4.12.0',
	'X-Device-Type': 'android',
	'X-App-Version': '3.8.0',
	'X-Build-Number': '144'
};

// ---------------------------------------------------------------------------
// Module-level token cache
// ---------------------------------------------------------------------------

let cachedToken: string | null = null;
let tokenExpiry = 0; // epoch seconds

function isTokenValid(): boolean {
	if (!cachedToken) return false;
	const now = Math.floor(Date.now() / 1000);
	return now < tokenExpiry - 60;
}

function invalidateToken(): void {
	cachedToken = null;
	tokenExpiry = 0;
}

async function fetchAnonToken(): Promise<string> {
	const res = await fetch(`${MOLECOOL_API}/api/token`, {
		method: 'POST',
		headers: {
			...MOLECOOL_HEADERS,
			'X-Timestamp': String(Date.now())
		},
		body: JSON.stringify({ client_secret: getClientSecret() })
	});

	if (!res.ok) {
		const text = await res.text();
		throw new Error(`Molecool /api/token failed (${res.status}): ${text}`);
	}

	const json = (await res.json()) as Record<string, unknown>;
	// Response shape: { code, status, data: { api_token: "..." } }
	const data = (json.data ?? json) as Record<string, unknown>;
	const token = (data.api_token ?? data.token ?? data.access_token) as string | undefined;

	if (!token) {
		throw new Error(`Molecool token endpoint returned no token: ${JSON.stringify(json)}`);
	}

	try {
		const claims = decodeJwt(token);
		tokenExpiry = (claims.exp as number) ?? Math.floor(Date.now() / 1000) + 86400;
	} catch {
		tokenExpiry = Math.floor(Date.now() / 1000) + 86400;
	}

	cachedToken = token;
	return token;
}

/** Returns a valid anonymous JWT, fetching if expired. */
export async function getAnonToken(): Promise<string> {
	if (isTokenValid()) return cachedToken!;
	return fetchAnonToken();
}

/**
 * Fetch from the Molecool API with required headers + Bearer token auto-injected.
 * Retries once on 401 by clearing the token cache.
 *
 * @param path - API path starting with "/" (e.g. "/api/v1/cctv")
 */
export async function molecoolFetch(path: string, init: RequestInit = {}): Promise<Response> {
	const url = `${MOLECOOL_API}${path}`;

	const buildHeaders = async (): Promise<Record<string, string>> => ({
		...MOLECOOL_HEADERS,
		'X-Timestamp': String(Date.now()),
		Authorization: `Bearer ${await getAnonToken()}`,
		...((init.headers as Record<string, string> | undefined) ?? {})
	});

	let res = await fetch(url, { ...init, headers: await buildHeaders() });

	if (res.status === 401) {
		invalidateToken();
		res = await fetch(url, { ...init, headers: await buildHeaders() });
	}

	return res;
}

interface Env {
	REFRESH_URL: string;
}

interface RefreshResponse {
	ok: boolean;
	count?: number;
	upstream_ms?: number;
	total_ms?: number;
	ttl_seconds?: number;
	ts?: number;
	error?: string;
}

async function warmCache(trigger: string, refreshUrl: string): Promise<RefreshResponse> {
	const start = Date.now();
	try {
		const res = await fetch(refreshUrl, {
			method: 'GET',
			headers: { 'User-Agent': 'streetside-warmer/1.0' },
			// Bypass any HTTP cache
			cf: { cacheTtl: 0, cacheEverything: false }
		});
		const elapsed = Date.now() - start;
		if (!res.ok) {
			const body = await res.text();
			console.error(`[${trigger}] refresh failed: HTTP ${res.status} in ${elapsed}ms — ${body.slice(0, 200)}`);
			return { ok: false, error: `HTTP ${res.status}: ${body.slice(0, 200)}` };
		}
		const data = (await res.json()) as RefreshResponse;
		console.log(`[${trigger}] refresh OK: ${data.count} cameras, upstream ${data.upstream_ms}ms, total ${data.total_ms}ms, round-trip ${elapsed}ms`);
		return data;
	} catch (err) {
		const elapsed = Date.now() - start;
		const msg = err instanceof Error ? err.message : String(err);
		console.error(`[${trigger}] refresh threw after ${elapsed}ms: ${msg}`);
		return { ok: false, error: msg };
	}
}

export default {
	// Cron trigger — runs every 4 min
	async scheduled(event: ScheduledEvent, env: Env, ctx: ExecutionContext): Promise<void> {
		if (!env.REFRESH_URL) {
			console.error('REFRESH_URL secret not configured');
			return;
		}
		ctx.waitUntil(warmCache(`cron:${event.cron}`, env.REFRESH_URL));
	},

	// Health check — visit https://streetside-warmer.<subdomain>.workers.dev/ to manually trigger
	async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
		const url = new URL(request.url);
		if (!env.REFRESH_URL) {
			return new Response('REFRESH_URL secret not configured', { status: 500 });
		}
		if (url.pathname === '/trigger') {
			const result = await warmCache('manual', env.REFRESH_URL);
			return Response.json(result, { status: result.ok ? 200 : 502 });
		}
		// Default: status page
		return new Response(
			`streetside-warmer\nCron: */4 * * * * (every 4 min)\nTarget: ${env.REFRESH_URL.replace(/\?key=.+$/, '?key=***')}\nManual trigger: GET /trigger\n`,
			{ headers: { 'Content-Type': 'text/plain' } }
		);
	}
};

/// <reference types="@cloudflare/workers-types" />

declare global {
	namespace App {
		interface Platform {
			env: {
				CACHE: KVNamespace;
				ASSETS: Fetcher;
				REFRESH_SECRET?: string;
				MOLECOOL_CLIENT_SECRET?: string;
				[key: string]: unknown;
			};
			ctx: ExecutionContext;
			caches: CacheStorage & { default: Cache };
			cf: IncomingRequestCfProperties;
		}
	}

	const __BUILD_TIME__: string;
}

export {};

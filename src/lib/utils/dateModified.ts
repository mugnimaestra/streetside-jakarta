/** Build-time ISO timestamp injected by Vite (see vite.config.ts `define`). */
export const BUILD_TIME: string = __BUILD_TIME__;

/** Format an ISO date for display in Asia/Jakarta locale. */
export function formatLastUpdated(iso: string): string {
	const d = new Date(iso);
	if (Number.isNaN(d.getTime())) return iso;
	return new Intl.DateTimeFormat('en-GB', {
		day: 'numeric',
		month: 'long',
		year: 'numeric',
		timeZone: 'Asia/Jakarta'
	}).format(d);
}

/** ISO date for the current build (no time, just YYYY-MM-DD). */
export function buildDateISO(): string {
	return new Date(BUILD_TIME).toISOString().slice(0, 10);
}

// =============================================================================
// Distance utilities — Haversine formula for great-circle distance.
// Pure, dependency-free.
// =============================================================================

const EARTH_RADIUS_KM = 6371;

const toRad = (deg: number): number => (deg * Math.PI) / 180;

/**
 * Great-circle distance between two lat/lng points in kilometers.
 */
export function haversine(lat1: number, lng1: number, lat2: number, lng2: number): number {
	const dLat = toRad(lat2 - lat1);
	const dLng = toRad(lng2 - lng1);
	const a =
		Math.sin(dLat / 2) ** 2 +
		Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
	const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
	return EARTH_RADIUS_KM * c;
}

/**
 * Format a distance in km for human display.
 *  - < 1 km  → "850 m"
 *  - < 10 km → "1.2 km"
 *  - else    → "12 km"
 */
export function formatDistance(km: number): string {
	if (!Number.isFinite(km) || km < 0) return '—';
	if (km < 1) return `${Math.round(km * 1000)} m`;
	if (km < 10) return `${km.toFixed(1)} km`;
	return `${Math.round(km)} km`;
}

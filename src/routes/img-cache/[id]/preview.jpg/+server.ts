import type { RequestHandler } from './$types';
import type { CameraDetail } from '$lib/types/cctv';

// 1x1 transparent SVG placeholder. Returned with status 200 on any error so
// crawlers keep the URL indexed; short cache lets it recover later.
const PLACEHOLDER_SVG =
	'<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"><rect width="1" height="1" fill="none"/></svg>';

function fallback(): Response {
	return new Response(PLACEHOLDER_SVG, {
		status: 200,
		headers: {
			'Content-Type': 'image/svg+xml',
			'Cache-Control': 'public, max-age=300'
		}
	});
}

export const GET: RequestHandler = async ({ params, fetch }) => {
	const { id } = params;
	if (!id) return fallback();

	let camera: CameraDetail;
	try {
		const detailRes = await fetch(`/api/cameras/${encodeURIComponent(id)}`);
		if (!detailRes.ok) return fallback();
		camera = (await detailRes.json()) as CameraDetail;
	} catch {
		return fallback();
	}

	const imageUrl = camera.image1;
	if (!imageUrl) return fallback();

	let upstream: Response;
	try {
		upstream = await fetch(imageUrl, { method: 'GET' });
	} catch {
		return fallback();
	}

	if (!upstream.ok) return fallback();

	return new Response(upstream.body, {
		status: 200,
		headers: {
			'Content-Type': 'image/jpeg',
			'Cache-Control':
				'public, max-age=86400, s-maxage=604800, stale-while-revalidate=2592000',
			'CDN-Cache-Control': 'public, max-age=2592000',
			'X-Robots-Tag': 'index, follow'
		}
	});
};

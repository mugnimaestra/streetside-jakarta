// =============================================================================
// Molecool CCTV API types
// =============================================================================

/** Camera list item — fields returned by GET /api/v1/cctv */
export interface CameraListItem {
	id: number;
	cctv_name: string;
	city_name: string;
	address: string;
	latitude: number | string;
	longitude: number | string;
	image1: string;
	image2: string;
	is_enabled: boolean | number;
	view_count: number;
	favorite: boolean | number;
	shareable_url: string;
}

/** Camera detail — fields returned by GET /api/cctv/{id}. Extends list item. */
export interface CameraDetail extends CameraListItem {
	hls: string;
	rtmp: string;
	rtsp: string;
	description: string;
	district_name: string;
	subdistrict_name: string;
}

/** Pagination meta block. */
export interface ApiMeta {
	current_page?: number;
	last_page?: number;
	per_page?: number;
	total?: number;
}

export interface CameraListResponse {
	data: CameraListItem[];
	meta?: ApiMeta;
}

export interface CameraDetailResponse {
	data: CameraDetail;
}

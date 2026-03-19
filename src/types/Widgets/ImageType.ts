import { LEOGeoJson } from '../LEO/LEOSharedTypes';

type WidgetImageType = {
	_id: string;
	title: string;
	original_public_id?: string;
	notes?: string;
	resource_raw: {
		asset_id?: string;
		public_id?: string;
		version?: number;
		version_id?: string;
		signature?: string;
		width?: number;
		height?: number;
		format?: 'avif' | 'webp' | 'jpg' | 'png' | 'gif';
		resource_type?: 'image' | 'video';
		created_at?: string;
		pages?: number;
		bytes?: number;
		type?: string;
		etag?: string;
		placeholder?: boolean;
		url: string;
		secure_url: string;
		folder?: string;
		access_mode?: string;
		exif?: {
			Artist?: string;
			BitsPerSample?: string;
			ColorSpace?: string;
			Copyright?: string;
			DateTime?: string;
			ExifOffset?: string;
			ExifVersion?: string;
			FlashPixVersion?: string;
			ImageLength?: string;
			ImageWidth?: string;
			Orientation?: string;
			PhotometricInterpretation?: string;
			PixelXDimension?: string;
			PixelYDimension?: string;
			ResolutionUnit?: string;
			SamplesPerPixel?: string;
			Software?: string;
			Compression?: string;
			JPEGInterchangeFormat?: string;
			JPEGInterchangeFormatLength?: string;
			XResolution?: string;
			YResolution?: string;
		};
		original_filename?: string;
		api_key?: string;
	};
	categories_ids?: string[];
	tags_ids?: string[];
	alt_text_raw?: string;
	focal_point?: { x: number; y: number };
	credits?: string;
	administrator_notes?: string;
	use_information?: string;
	expires?: string;
	default_asset_id?: {
		id: string;
		modelName?: string;
	};
	loc?: LEOGeoJson;
	content_owner?: string;
	title_sort?: string;
	updated?: string;
	private?: boolean;
	deleted?: boolean;
	created?: string;
	id?: string;
	type?: 'image' | 'video' | 'upload';
	resource?: {
		raw: {
			resource_type?: 'image' | 'video';
			format?: 'avif' | 'webp' | 'jpg' | 'png' | 'gif';
			pages?: number;
			public_id?: string;
		};
		focalPoint?: {
			x: number;
			y: number;
		};
	};
	inAssetRequest?: boolean;
	alt_text?: string;
	expired?: boolean;
	/* eslint-disable-next-line @typescript-eslint/no-explicit-any */
	[key: string]: any; // custom fileds handler
};

export default WidgetImageType;

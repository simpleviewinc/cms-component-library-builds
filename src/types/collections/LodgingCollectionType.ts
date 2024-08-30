/* eslint-disable @typescript-eslint/no-explicit-any */
export type LodgingCollectionType = {
	_id: string;
	recid: number;
	title: string;
	primary_category?: {
		primary?: boolean;
		subcatid?: number;
		subcatname?: string;
		catname: string;
		catid: number;
	};
	region?: {
		id: number;
		title: string;
	};
	amenities?: {
		listid?: number;
		tabshortname?: string;
		amenitytabid?: number;
		valuearray?: {
			[index: string]: any;
			listid?: number;
			value?: string;
		}[];
		value?: any;
		label: string;
		shortname?: string;
		amenitygroupid?: number;
		digits?: number;
		fieldid?: number;
		typeid?: number;
		type?: string;
		value_raw: any;
		value_string: string;
		uniquename?: string;
	}[];
	city?: string;
	acctid: number;
	link: {
		url: string;
	};
	description?: string;
	address?: string;
	phone?: string;
	asset?: {
		type: 'image' | 'video';
		resource: {
			raw: {
				resource_type: 'image' | 'video';
				format: 'avif' | 'webp' | 'jpg' | 'png' | 'gif';
				public_id?: string;
			};
		};
	};
};

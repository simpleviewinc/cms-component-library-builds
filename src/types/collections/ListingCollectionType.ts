import WidgetImageType from '../Widgets/ImageType';

export type ListingCollectionType = {
	/* eslint-disable-next-line @typescript-eslint/no-explicit-any */
	[index: string]: any;
	_id: string;
	recid: number | string;
	title: string;
	isDTN?: boolean;
	isdtn?: boolean;
	/* eslint-disable-next-line @typescript-eslint/no-explicit-any */
	icon?: any;
	time_range?: string | number;
	jrs_booking_id?: string | number;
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
		/* eslint-disable-next-line @typescript-eslint/no-explicit-any */
		icon?: any;
		listid?: number;
		tabshortname?: string;
		amenitytabid?: number;
		valuearray?: {
			/* eslint-disable-next-line @typescript-eslint/no-explicit-any */
			[index: string]: any;
			listid?: number;
			value?: string;
		}[];
		/* eslint-disable-next-line @typescript-eslint/no-explicit-any */
		value?: any;
		label: string;
		shortname?: string;
		amenitygroupid?: number;
		digits?: number;
		fieldid?: number;
		typeid?: number;
		type?: string;
		/* eslint-disable-next-line @typescript-eslint/no-explicit-any */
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
		resource: WidgetImageType['resource'];
		alt_text?: string;
	};
	/* eslint-disable-next-line @typescript-eslint/no-explicit-any */
	booking?: any;
};

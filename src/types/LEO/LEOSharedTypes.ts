export type LEOUdfObjType = {
	name?: string;
	fieldid?: number;
	typeid?: number;
	type?: string;
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	value?: any;
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	value_raw?: any;
	value_string?: string;
	valuearray?: {
		listid: number;
		value: string;
	}[];
	digits?: number;
	listid?: number;
};

export type LEOAmenityDataType = {
	tabshortname: string;
	amenitytabid: number;
	value?: string;
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	value_raw?: any;
	value_string?: string;
	valuearray: {
		listid: number;
		value: string;
	}[];
	label: string;
	shortname: string;
	amenitygroupid: number;
	fieldid: number;
	typeid: number;
	uniquename?: string;
	type?: string;
	listid?: number;
	digits?: number;
};

export type LEOGeoJson = {
	type?: string;
	coordinates: number[];
};

export type LEOBooleanBinaryType = boolean | 0 | 1;

export type LEOListingCategoryMap = {
	lodging: number[];
	restaurant: number[];
	attraction: number[];
	tour: number[];
};

export type LEOMediaType = {
	mediathumbfile?: string;
	mediaid?: number;
	mediafile?: string;
	mediathumburl?: string;
	mediaurl?: string;
	sortorder?: number;
	medianame?: string;
	mediadesc?: string;
	mediatype?: string;
	focal_point?: {
		x: number;
		y: number;
	};
	mediacopyright?: string;
};

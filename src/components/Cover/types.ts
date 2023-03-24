import { ExternalLinkUrl, LinkAsset } from '../Link';
import { DifficultyLevel } from '../Difficulty';
import { PriceRatingType } from '../PriceScale';

export type CategoryMap = {
	accommodation: number[];
	restaurant: number[];
	attraction: number[];
	tour: number[];
};

export type CategoryType = {
	id: number;
	title: string;
};

export type CoverTypes =
	| 'accommodation'
	| 'restaurant'
	| 'attraction'
	| 'tour'
	| 'trail'
	| 'event'
	| 'blog'
	| 'offer'
	| 'mediagallery'
	| 'navItem'
	| 'slide';

export type FeedTypes =
	| Exclude<CoverTypes, keyof CategoryMap>
	| 'listings';

export type RatingType = {
	link: ExternalLinkUrl;
	rating: number;
	image: string;
};

export type AssetType = {
	type: 'image' | 'video';
	thumbnail: string;
	videourl?: string;
};

export type DataType = {
	[index: string]: any;
	asset: AssetType;
	type: Exclude<CoverTypes, keyof CategoryMap> | 'listing';
	title: string;
	recid?: number;
	subtitle?: string;
	link?: LinkAsset;
	cat?: CategoryType;
	primary_cat?: CategoryType;
	cats?: CategoryType[];
	subcats?: CategoryType[];
	venue?: CategoryType;
	region?: CategoryType;
	nextDate?: string;
	startDate?: string;
	endDate?: string;
	publishDate?: string;
	teaser?: string;
	description?: string;
	tickets_link?: string;
	rating?: RatingType;
	price?: {
		value: PriceRatingType;
		text?: string;
	};
	difficulty?: keyof typeof DifficultyLevel;
	distance?: string;
	time_range?: string;
	tags?: CategoryType[];
	listings?: CategoryType[];
	credit?: string;
	hasTripBuilder?: boolean;
	isDTN?: boolean;
};

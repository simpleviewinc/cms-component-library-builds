import { HeadingType } from './shared';
import { LinkAsset, ExternalLinkUrl } from '../components/Link';
import { PriceRatingType } from '../components/PriceScale';
import { DifficultyLevel } from '../components/Difficulty';

export type CategoryMap = {
	accommodation: number[];
	restaurant: number[];
	attraction: number[];
	tour: number[];
};

export type CategoryType = {
	id: number;
	name: string;
};

export type CardTypes =
	| 'accommodation'
	| 'restaurant'
	| 'attraction'
	| 'tour'
	| 'trails'
	| 'events'
	| 'blogs'
	| 'offers'
	| 'mediagallery'
	| 'nav'
	| 'slides';

export type DetailsType = {
	title: string;
	heading?: HeadingType;
	credits?: string;
	link?: LinkAsset;
	description?: string;
	primaryCategory?: CategoryType;
	categories?: CategoryType[];
	region?: string;
	priceLevel?: PriceRatingType;
	startDate?: Date;
	endDate?: Date;
	nextDate?: Date;
	publishDate?: Date;
	location?: string;
	timeRange?: number | string;
	difficulty?: keyof typeof DifficultyLevel;
	distance?: number | string;
	hasTripBuilder?: boolean;
	hasYelp?: boolean;
	hasTripadvisor?: boolean;
	yelpRating?: {
		alt: string;
		image: string | JSX.Element;
		url: ExternalLinkUrl;
	};
	tripadvisorRating?: {
		alt: string;
		image: string | JSX.Element;
		url: ExternalLinkUrl;
	};
};

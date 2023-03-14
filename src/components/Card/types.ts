import { ExternalLinkUrl } from '../Link';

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

export type FeedTypes =
	| Exclude<CardTypes, keyof CategoryMap>
	| 'listings';

export type RatingType = {
	image: string;
	url: ExternalLinkUrl;
	alt?: string;
};

export type DistanceType = {
	distance: number;
	units: 'Miles' | 'Km';
};

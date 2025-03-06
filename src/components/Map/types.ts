import type { ListingType } from '../../types/LEO/ListingType';
import type { ListingDetailType } from '../../types/LEO/detail/ListingDetailType';

export type Coordinates = {
	lat: number;
	long: number;
};

export type POI = ListingType | ListingDetailType;

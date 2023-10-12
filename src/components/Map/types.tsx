import { LinkAsset } from '../Link';

export type Coordinates = {
	lat: number;
	long: number;
};

export type POI = {
	id: string;
	loc: Coordinates;
	description?: string;
	link?: LinkAsset;
};

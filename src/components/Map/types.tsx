import React from 'react';
import { LinkAsset } from '../Link';

export type Coordinates = {
	lat: number;
	long: number;
};

export type POI = {
	id: string;
	loc: Coordinates;
	title?: string;
	description?: string;
	link?: LinkAsset;
};

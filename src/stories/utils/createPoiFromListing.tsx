import React from 'react';
import { ListingType } from '../../types/LEO/ListingType';
import createImageFromLeoMedia from './createImageFromLeoMedia';

const generateSourcesParams = {
	sizes: [],
	defaultSize: {
		width: 75,
		aspect: 1,
	},
};

export function createPoiFromListing({
	listing,
	icon,
	subtitle,
}: {
	listing: ListingType;
	icon?: React.ReactNode;
	subtitle?: (listing: ListingType) => string | undefined;
}) {
	return {
		id: listing.recid || '',
		latitude: listing.latitude || 0,
		longitude: listing.longitude || 0,
		title: listing.title,
		icon,
		slideProps: {
			asset:
				listing.media?.[0] &&
				createImageFromLeoMedia(
					listing.media?.[0],
					generateSourcesParams,
				),
			subtitle: subtitle && subtitle(listing),
		},
	};
}

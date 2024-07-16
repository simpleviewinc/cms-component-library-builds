// TODO: if we add more exports to this file, remove the comment below
/* eslint-disable import/prefer-default-export */
import * as DataTypes from '../types/data-types';
import {
	ListingCategoryMap,
	LEOVariantTypes,
} from '../types/LEO/LEOSharedTypes';

export function getVariantType({
	type,
	listingsCategoryMap,
	primaryCategory = undefined,
}: {
	type: DataTypes.DataType['type'];
	listingsCategoryMap: DataTypes.CategoryMap;
	primaryCategory?: DataTypes.CategoryType;
}): DataTypes.VariantTypes {
	let dataType: DataTypes.VariantTypes = 'slide';

	if (type !== 'listing') {
		dataType = type as DataTypes.VariantTypes;
	} else if (primaryCategory) {
		Object.keys(listingsCategoryMap).forEach((k) => {
			const key = k as keyof DataTypes.CategoryMap;

			if (
				listingsCategoryMap[key].some(
					(cat) => cat === primaryCategory?.id,
				)
			) {
				dataType = key as DataTypes.VariantTypes;
			}
		});
	}

	return dataType;
}

export function getListingVariantType({
	isListing,
	isEvent,
	isOffer,
	listingsCategoryMap,
	primaryCategory = undefined,
}: {
	isListing: boolean;
	isEvent: boolean;
	isOffer: boolean;
	listingsCategoryMap: ListingCategoryMap;
	primaryCategory?: number;
}): LEOVariantTypes {
	let dataType: LEOVariantTypes = 'listing';

	if (isEvent) {
		dataType = 'event';
	} else if (isOffer) {
		dataType = 'offer';
	} else if (isListing && primaryCategory) {
		Object.keys(listingsCategoryMap).forEach((k) => {
			const key = k as keyof ListingCategoryMap;
			if (
				listingsCategoryMap[key].some(
					(cat) => cat === primaryCategory,
				)
			) {
				dataType = key as LEOVariantTypes;
			}
		});
	}

	return dataType;
}

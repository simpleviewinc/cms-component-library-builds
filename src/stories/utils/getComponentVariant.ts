import {
	CategoryMap,
	IdType,
	VariantTypes,
} from '../../types/data-types';

interface GetComponentVariantParams {
	type: Exclude<VariantTypes, keyof CategoryMap> | 'listing';
	listingsCategoryMap: CategoryMap;
	primaryCategory?: IdType;
}

function getComponentVariant({
	type,
	listingsCategoryMap,
	primaryCategory,
}: GetComponentVariantParams): VariantTypes {
	if (type !== 'listing') {
		return type;
	}

	if (primaryCategory) {
		const listingCategoryKeys = Object.entries(
			listingsCategoryMap,
		) as [keyof CategoryMap, number[]][];

		// What a terrible rule...
		// eslint-disable-next-line no-restricted-syntax
		for (const [key, categoryIds] of listingCategoryKeys) {
			if (categoryIds.includes(Number(primaryCategory))) {
				return key;
			}
		}
	}

	return 'slide';
}

export default getComponentVariant;

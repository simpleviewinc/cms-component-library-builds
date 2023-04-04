// TODO: if we add more exports to this file, remove the comment below
/* eslint-disable import/prefer-default-export */
import * as DataTypes from '../types/data-types';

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

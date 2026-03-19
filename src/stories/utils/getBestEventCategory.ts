import { CategoryType } from '../../types/data-types';

interface GetBestEventCategoryParams {
	primaryCategory?: CategoryType;
	cat?: CategoryType;
	cats?: CategoryType[];
	subcats?: CategoryType[];
}

function getBestEventCategory({
	primaryCategory,
	cat,
	cats,
	subcats,
}: GetBestEventCategoryParams): CategoryType | undefined {
	if (primaryCategory) {
		return primaryCategory;
	}

	if (cat) {
		return cat;
	}

	if (cats?.length) {
		return cats[0];
	}

	if (subcats?.length) {
		return subcats[0];
	}

	return undefined;
}

export default getBestEventCategory;

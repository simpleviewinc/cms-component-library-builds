import { DetailsType, CardTypes } from '../../types/details';

/**
 * The `useDetailsValidation` hook takes a data object and returns two new objects: `detailList` and `listContents`.
 * `detailList` contains getter functions that validate every piece of data.
 * `listContents`' properties pertain to different card "types" (accommodation, restaurant, event, etc.), and each contain an array of details that can be found on those card types.
 */
export default function useDetailsValidation(props: DetailsType) {
	const detailList = {
		get title() {
			return !!props.title?.trim().length && props.title.trim();
		},
		get primaryCategory() {
			return (
				!!props.primaryCategory &&
				!!Object.values(props.primaryCategory).length &&
				!!props.primaryCategory?.name && {
					...props.primaryCategory,
					name: props.primaryCategory.name.trim(),
				}
			);
		},
		get categories() {
			return (
				!!props.categories?.length &&
				props.categories.map((cat) => {
					return {
						...cat,
						name: cat.name.trim(),
					};
				})
			);
		},
		get region() {
			return !!props.region?.trim().length && props.region.trim();
		},
		get location() {
			return (
				!!props.location?.trim().length && props.location.trim()
			);
		},
		get yelpRating() {
			return (
				!!props.hasYelp &&
				!!props.yelpRating &&
				!!Object.values(props.yelpRating).length &&
				!!props.yelpRating?.image &&
				props.yelpRating
			);
		},
		get tripadvisorRating() {
			return (
				!!props.hasTripadvisor &&
				!!props.tripadvisorRating &&
				!!Object.values(props.tripadvisorRating).length &&
				!!props.tripadvisorRating?.image &&
				props.tripadvisorRating
			);
		},
		get priceLevel() {
			return !!props.priceLevel && props.priceLevel;
		},
		get dateRange() {
			return (
				(!!props.startDate || !!props.endDate) && {
					start: props.startDate,
					end: props.endDate,
				}
			);
		},
		get publishDate() {
			return !!props.publishDate && props.publishDate;
		},
		get nextDate() {
			return !!props.nextDate && props.nextDate;
		},
		get timeRange() {
			return (
				!!props.timeRange &&
				(typeof props.timeRange === 'string'
					? props.timeRange.trim()
					: `${Math.floor(props.timeRange)} Hours${
							props.timeRange -
								Math.floor(props.timeRange) >
								0 &&
							` ${Math.round(
								(props.timeRange -
									Math.floor(props.timeRange)) *
									60,
							)} Mins.`
					  }`)
			);
		},
		get distance() {
			return (
				!!props.distance &&
				(typeof props.distance === 'string'
					? props.distance.trim()
					: `${props.distance} Miles`)
			);
		},
		get validDate() {
			return (
				(!!props.startDate || !!props.endDate) && {
					start: props.startDate,
					end: props.endDate,
				}
			);
		},
		get difficulty() {
			return (
				!!props.difficulty?.trim().length && props.difficulty
			);
		},
		get description() {
			return (
				!!props.description?.trim().length &&
				props.description.trim()
			);
		},
		get credits() {
			return (
				!!props.credits?.trim().length && props.credits.trim()
			);
		},
	};
	const listContents: {
		[Property in Exclude<
			CardTypes,
			'mediagallery' | 'nav' | 'slides'
		>]: any[];
	} = {
		accommodation: [
			detailList.primaryCategory,
			detailList.yelpRating,
			detailList.tripadvisorRating,
		],
		restaurant: [
			detailList.region,
			detailList.yelpRating,
			detailList.tripadvisorRating,
			detailList.priceLevel,
		],
		events: [detailList.location, detailList.dateRange],
		tour: [
			detailList.region,
			detailList.categories,
			detailList.timeRange,
			detailList.yelpRating,
			detailList.tripadvisorRating,
		],
		trails: [
			detailList.region,
			detailList.categories,
			detailList.distance,
		],
		attraction: [
			detailList.region,
			detailList.categories,
			detailList.yelpRating,
			detailList.tripadvisorRating,
		],
		blogs: [detailList.publishDate],
		offers: [detailList.location, detailList.validDate],
	};

	Object.keys(listContents).forEach((key) => {
		const objKey = key as keyof typeof listContents;

		listContents[objKey] = listContents[objKey].filter((li) => li);
	});

	return { detailList, listContents };
}

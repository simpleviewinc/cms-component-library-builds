import { DetailsType } from '../../types/details';
import useDetailsValidation from './useDetailsValidation';

const details: DetailsType = {
	title: 'Test Title',
	credits: 'Klyve Gorber',
	link: {
		url: 'https://kylejorve.com',
	},
	description: `Forget the fat lady! You're obsessed with the fat lady! Drive us out of here! So you two dig up, dig up dinosaurs? Checkmate... Yes, Yes, without the oops! Must go faster... go, go, go, go, go! Yeah, but John, if The Pirates of the Caribbean breaks down, the pirates don't eat the tourists.`,
	primaryCategory: {
		id: 0,
		name: 'category',
	},
	categories: [
		{
			name: 'Stuff',
			id: 0,
		},
		{
			name: 'Things',
			id: 1,
		},
		{
			name: 'Other',
			id: 2,
		},
	],
	region: 'Tersing',
	priceLevel: 3,
	startDate: new Date('2023-02-01'),
	endDate: new Date('2023-05-02'),
	nextDate: new Date('2023-02-25'),
	publishDate: new Date('2023-02-01T21:00:41.525Z'),
	location: 'Auerstel',
	timeRange: 5.5,
	difficulty: 'hard',
	distance: 5.5,
};

describe('useDetailsValidation', () => {
	it('returns a valid detailList object', () => {
		const { detailList } = useDetailsValidation(details);
		const hasProvidedDetails = Object.entries(detailList).every(
			([key, val]) => {
				if (!Object.keys(details).some((k) => k === key))
					return true;

				return !!val;
			},
		);
		const detailsNotProvidedAreFalse =
			detailList.yelpRating === false &&
			detailList.tripadvisorRating === false;

		expect(
			hasProvidedDetails && detailsNotProvidedAreFalse,
		).toBeTruthy();
	});

	it('returns a valid listContents object', () => {
		const { listContents } = useDetailsValidation(details);

		const accommodationListIsValid =
			listContents.accommodation.length === 1;
		const restaurantListIsValid =
			listContents.restaurant.length === 2;
		const eventsListIsValid = listContents.events.length === 2;
		const tourListIsValid = listContents.tour.length === 3;
		const trailsListIsValid = listContents.trails.length === 3;
		const attractionListIsValid =
			listContents.attraction.length === 2;
		const blogsListIsValid = listContents.blogs.length === 1;
		const offersListIsValid = listContents.offers.length === 2;
		const allValid = [
			accommodationListIsValid,
			restaurantListIsValid,
			eventsListIsValid,
			tourListIsValid,
			trailsListIsValid,
			attractionListIsValid,
			blogsListIsValid,
			offersListIsValid,
		];

		expect(allValid.every((val) => val)).toBeTruthy();
	});
});

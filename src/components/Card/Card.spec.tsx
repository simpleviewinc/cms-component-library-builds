/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Card from './Card';
import { LinkAsset } from '../Link';
import detailStyles from '../Details/Details.module.css';
import mediaStyles from '../SlideMedia/SlideMedia.module.css';

const listingsCategoryMap = {
	accommodation: [0],
	restaurant: [1],
	attraction: [2],
	tour: [3],
};
const asset = {
	sources: [
		{
			imageUrl:
				'https://kylejorve.com/images/gallery/pendrakes-chamber/final/kyle-jorve_pendrakes-chamber-1920.jpg',
		},
	],
	defaultSource: {
		imageUrl:
			'https://kylejorve.com/images/gallery/pendrakes-chamber/final/kyle-jorve_pendrakes-chamber-640.jpg',
	},
	credits: 'Kyle Jorve',
};
const link: LinkAsset = {
	url: 'https://kylejorve.com',
};
const region = 'Tersing';
const location = 'Auerstel';
const categories = [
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
];
const description = `Yeah, but your scientists were so preoccupied with whether or not they could, they didn't stop to think if they should. Yeah, but John, if The Pirates of the Caribbean breaks down, the pirates don't eat the tourists.`;
const stars = `data:image/png;base64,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`;
const taRating =
	'https://www.tripadvisor.com/img/cdsi/img2/ratings/traveler/4.5-27218-5.svg';

describe('Card', () => {
	it('renders hotel data', () => {
		const title = 'A Very Fancy Castle';
		const primaryCategory = {
			id: 0,
			name: 'Medieval Fantasy',
		};

		render(
			<Card
				data={{
					title,
					asset,
					link,
					region,
					primaryCategory,
					yelpRating: {
						image: stars,
						alt: '4.5 stars',
						url: 'https://kylejorve.com',
					},
					hasYelp: true,
					tripadvisorRating: {
						image: taRating,
						alt: '4.5 stars',
						url: 'https://kylejorve.com',
					},
					hasTripadvisor: true,
					feedType: 'listings',
					hasTripBuilder: true,
				}}
				listingsCategoryMap={listingsCategoryMap}
				data-testid='test-card'
			/>,
		);
		const card = screen.getByTestId('test-card');
		const hasImage =
			card
				.querySelector('.img-cont .image')
				?.getAttribute('src') === asset.defaultSource.imageUrl;
		const hasTbButton = !!card.querySelector(
			`.${mediaStyles['tb-button']}`,
		);
		const hasTitle = card.textContent?.includes(title);
		const hasRegionTag = card.textContent?.includes(region);
		const hasCategory = card.textContent?.includes(
			primaryCategory.name,
		);
		const hasRating = !!card.querySelector(
			`.${detailStyles['yelp-rating']}`,
		);
		const all = [
			hasImage,
			hasTbButton,
			hasTitle,
			hasRegionTag,
			hasCategory,
			hasRating,
		];

		expect(all.every((item) => item)).toBeTruthy();
	});

	it('renders restaurant data', () => {
		const title = 'A Very Tasty Restaurant';
		const primaryCategory = {
			id: 1,
			name: 'Edible',
		};

		render(
			<Card
				data={{
					title,
					asset,
					link,
					region,
					primaryCategory,
					yelpRating: {
						image: stars,
						alt: '4.5 stars',
						url: 'https://kylejorve.com',
					},
					hasYelp: true,
					tripadvisorRating: {
						image: taRating,
						alt: '4.5 stars',
						url: 'https://kylejorve.com',
					},
					hasTripadvisor: true,
					priceLevel: 3,
					feedType: 'listings',
					hasTripBuilder: true,
				}}
				listingsCategoryMap={listingsCategoryMap}
				data-testid='test-card'
			/>,
		);
		const card = screen.getByTestId('test-card');
		const hasImage =
			card
				.querySelector('.img-cont .image')
				?.getAttribute('src') === asset.defaultSource.imageUrl;
		const hasTbButton = !!card.querySelector(
			`.${mediaStyles['tb-button']}`,
		);
		const hasTitle = card.textContent?.includes(title);
		const hasRegion = card.textContent?.includes(region);
		const hasCategoryTag = card.textContent?.includes(
			primaryCategory.name,
		);
		const hasRating = !!card.querySelector(
			`.${detailStyles['yelp-rating']}`,
		);
		const hasPriceScale = !!card.querySelector('.price-scale');
		const all = [
			hasImage,
			hasTbButton,
			hasTitle,
			hasRegion,
			hasCategoryTag,
			hasRating,
			hasPriceScale,
		];

		expect(all.every((item) => item)).toBeTruthy();
	});

	it('renders event data', () => {
		const title = 'A Very Cool Event';

		render(
			<Card
				data={{
					title,
					asset,
					link,
					location,
					startDate: new Date('2023-02-01'),
					endDate: new Date('2023-05-02'),
					nextDate: new Date('2023-02-25'),
					feedType: 'events',
					hasTripBuilder: true,
				}}
				listingsCategoryMap={listingsCategoryMap}
				data-testid='test-card'
			/>,
		);
		const card = screen.getByTestId('test-card');
		const hasImage =
			card
				.querySelector('.img-cont .image')
				?.getAttribute('src') === asset.defaultSource.imageUrl;
		const hasTbButton = !!card.querySelector(
			`.${mediaStyles['tb-button']}`,
		);
		const hasTitle = card.textContent?.includes(title);
		const hasLocation = card.textContent?.includes(location);
		const hasDateBlock = !!card.querySelector('.date-mini');
		const hasDateRange = !!card.querySelector('.date-range');
		const all = [
			hasImage,
			hasTbButton,
			hasTitle,
			hasLocation,
			hasDateBlock,
			hasDateRange,
		];

		expect(all.every((item) => item)).toBeTruthy();
	});

	it('renders tour data', () => {
		const title = 'A Very Fun Tour';

		render(
			<Card
				data={{
					title,
					asset,
					link,
					region,
					primaryCategory: {
						id: 3,
						name: 'tour',
					},
					categories,
					timeRange: 3.5,
					yelpRating: {
						image: stars,
						alt: '4.5 stars',
						url: 'https://kylejorve.com',
					},
					hasYelp: true,
					feedType: 'listings',
					hasTripBuilder: true,
				}}
				listingsCategoryMap={listingsCategoryMap}
				data-testid='test-card'
			/>,
		);
		const card = screen.getByTestId('test-card');
		const hasImage =
			card
				.querySelector('.img-cont .image')
				?.getAttribute('src') === asset.defaultSource.imageUrl;
		const hasTbButton = !!card.querySelector(
			`.${mediaStyles['tb-button']}`,
		);
		const hasRating = !!card.querySelector(
			`.${detailStyles['yelp-rating']}`,
		);
		const hasTitle = card.textContent?.includes(title);
		const hasRegion = card.textContent?.includes(region);
		const hasTimeRange =
			card.textContent?.includes('3 Hours 30 Mins.');
		const hasCategories = categories.every((cat) =>
			card.textContent?.includes(cat.name),
		);
		const all = [
			hasImage,
			hasTbButton,
			hasRating,
			hasTitle,
			hasRegion,
			hasTimeRange,
			hasCategories,
		];

		expect(all.every((item) => item)).toBeTruthy();
	});

	it('renders trail data', () => {
		const title = 'A Very Long Trail';

		render(
			<Card
				data={{
					title,
					asset,
					link,
					region,
					categories,
					distance: {
						distance: 5.5,
						units: 'Miles',
					},
					difficulty: 'hard',
					feedType: 'trails',
				}}
				listingsCategoryMap={listingsCategoryMap}
				data-testid='test-card'
			/>,
		);
		const card = screen.getByTestId('test-card');
		const hasImage =
			card
				.querySelector('.img-cont .image')
				?.getAttribute('src') === asset.defaultSource.imageUrl;
		const hasTitle = card.textContent?.includes(title);
		const hasRegion = card.textContent?.includes(region);
		const hasDistance = card.textContent?.includes('5.5 Miles');
		const hasDifficulty = card.textContent
			?.toLowerCase()
			.includes('hard');
		const hasCategories = categories.every((cat) =>
			card.textContent?.includes(cat.name),
		);
		const all = [
			hasImage,
			hasTitle,
			hasRegion,
			hasDistance,
			hasCategories,
			hasDifficulty,
		];

		expect(all.every((item) => item)).toBeTruthy();
	});

	it('renders attraction data', () => {
		const title = 'A Very Attractive Attraction';

		render(
			<Card
				data={{
					title,
					asset,
					link,
					region,
					primaryCategory: {
						id: 2,
						name: 'attraction',
					},
					categories,
					yelpRating: {
						image: stars,
						alt: '4.5 stars',
						url: 'https://kylejorve.com',
					},
					hasYelp: true,
					feedType: 'listings',
					hasTripBuilder: true,
				}}
				listingsCategoryMap={listingsCategoryMap}
				data-testid='test-card'
			/>,
		);
		const card = screen.getByTestId('test-card');
		const hasImage =
			card
				.querySelector('.img-cont .image')
				?.getAttribute('src') === asset.defaultSource.imageUrl;
		const hasTitle = card.textContent?.includes(title);
		const hasRegion = card.textContent?.includes(region);
		const hasCategories = categories.every((cat) =>
			card.textContent?.includes(cat.name),
		);
		const hasRating = !!card.querySelector(
			`.${detailStyles['yelp-rating']}`,
		);
		const all = [
			hasImage,
			hasTitle,
			hasRegion,
			hasCategories,
			hasRating,
		];

		expect(all.every((item) => item)).toBeTruthy();
	});

	it('renders blog data', () => {
		const title = `You're going to want to read this`;
		const primaryCategory = {
			id: 6,
			name: 'Must Read',
		};

		render(
			<Card
				data={{
					title,
					asset,
					link,
					primaryCategory,
					publishDate: new Date('2023-02-01T21:00:41.525Z'),
					description,
					feedType: 'blogs',
				}}
				listingsCategoryMap={listingsCategoryMap}
				data-testid='test-card'
			/>,
		);
		const card = screen.getByTestId('test-card');
		const hasImage =
			card
				.querySelector('.img-cont .image')
				?.getAttribute('src') === asset.defaultSource.imageUrl;
		const hasTitle = card.textContent?.includes(title);
		const hasCategory = card.textContent?.includes(
			primaryCategory.name,
		);
		const hasDate = card.textContent?.includes('Feb 1 2023');
		const hasDescription = card.textContent?.includes(description);
		const all = [
			hasImage,
			hasTitle,
			hasCategory,
			hasDate,
			hasDescription,
		];

		expect(all.every((item) => item)).toBeTruthy();
	});

	it('renders offer data', () => {
		const title = 'A Very Exclusive Offer';

		render(
			<Card
				data={{
					title,
					asset,
					link,
					location,
					startDate: new Date('2023-02-01T21:00:41.525Z'),
					endDate: new Date('2023-05-02T21:00:41.525Z'),
					feedType: 'offers',
					hasTripBuilder: true,
				}}
				listingsCategoryMap={listingsCategoryMap}
				data-testid='test-card'
			/>,
		);
		const card = screen.getByTestId('test-card');
		const hasImage =
			card
				.querySelector('.img-cont .image')
				?.getAttribute('src') === asset.defaultSource.imageUrl;
		const hasTbButton = !!card.querySelector(
			`.${mediaStyles['tb-button']}`,
		);
		const hasTitle = card.textContent?.includes(title);
		const hasLocation = card.textContent?.includes(location);
		const hasValidDate =
			card.textContent?.includes('Feb 1, 2023') &&
			card.textContent?.includes('May 2, 2023');
		const all = [
			hasImage,
			hasTbButton,
			hasTitle,
			hasLocation,
			hasValidDate,
		];

		expect(all.every((item) => item)).toBeTruthy();
	});

	it('renders media gallery data', () => {
		const title = 'The Greatest Gallery';

		render(
			<Card
				data={{
					title,
					asset,
					link,
					description,
					feedType: 'mediagallery',
				}}
				listingsCategoryMap={listingsCategoryMap}
				data-testid='test-card'
			/>,
		);
		const card = screen.getByTestId('test-card');
		const hasImage =
			card
				.querySelector('.img-cont .image')
				?.getAttribute('src') === asset.defaultSource.imageUrl;
		const hasTitle = card.textContent?.includes(title);
		const hasDescription = card.textContent?.includes(description);
		const hasCredits = card.textContent?.includes(asset.credits);
		const all = [hasImage, hasTitle, hasDescription, hasCredits];

		expect(all.every((item) => item)).toBeTruthy();
	});

	it('renders a sponsored card', () => {
		const title = 'A Very Tasty Restaurant';

		render(
			<Card
				data={{
					title,
					asset,
					link,
					region,
					primaryCategory: {
						id: 1,
						name: 'Edible',
					},
					yelpRating: {
						image: stars,
						alt: '4.5 stars',
						url: 'https://kylejorve.com',
					},
					hasYelp: true,
					feedType: 'listings',
					sponsored: true,
					hasTripBuilder: true,
				}}
				listingsCategoryMap={listingsCategoryMap}
				data-testid='test-card'
			/>,
		);
		const card = screen.getByTestId('test-card');
		const hasSponsoredText = card.textContent
			?.toLowerCase()
			.includes('sponsored');

		expect(hasSponsoredText).toBeTruthy();
	});

	it('renders an h3 tag', () => {
		const title = 'A Very Tasty Restaurant';
		const primaryCategory = {
			id: 1,
			name: 'Edible',
		};

		render(
			<Card
				data={{
					title,
					asset,
					link,
					region,
					primaryCategory,
					yelpRating: {
						image: stars,
						alt: '4.5 stars',
						url: 'https://kylejorve.com',
					},
					hasYelp: true,
					feedType: 'listings',
					hasTripBuilder: true,
				}}
				listingsCategoryMap={listingsCategoryMap}
				data-testid='test-card'
				heading={3}
			/>,
		);
		const card = screen.getByTestId('test-card');
		const titleIsH3 =
			card.querySelector(`.${detailStyles['card-title']}`)
				?.tagName === 'H3';

		expect(titleIsH3).toBeTruthy();
	});

	it('renders links', () => {
		const title = 'A Very Tasty Restaurant';
		const primaryCategory = {
			id: 1,
			name: 'Edible',
		};

		render(
			<Card
				data={{
					title,
					asset,
					link,
					region,
					primaryCategory,
					yelpRating: {
						image: stars,
						alt: '4.5 stars',
						url: 'https://kylejorve.com',
					},
					hasYelp: true,
					feedType: 'listings',
					hasTripBuilder: true,
				}}
				listingsCategoryMap={listingsCategoryMap}
				data-testid='test-card'
			/>,
		);
		const card = screen.getByTestId('test-card');
		const hasLinks = Array.from(card.querySelectorAll('a')).every(
			(a) => a.getAttribute('href') === link.url,
		);

		expect(hasLinks).toBeTruthy();
	});

	it('renders a video button', () => {
		const title = 'A Video Slide';

		render(
			<Card
				data={{
					title,
					asset: {
						...asset,
						isVideo: true,
					},
					link,
					description,
					feedType: 'slides',
				}}
				listingsCategoryMap={listingsCategoryMap}
				data-testid='test-card'
			/>,
		);
		const card = screen.getByTestId('test-card');
		const hasVideoButton = !!card.querySelector(
			`.${mediaStyles['play-button']}`,
		);

		expect(hasVideoButton).toBeTruthy();
	});

	it('toggles the Tripbuilder button', async () => {
		const user = userEvent.setup();

		render(
			<Card
				data={{
					title: 'A Very Tasty Restaurant',
					asset,
					link,
					region,
					primaryCategory: {
						id: 1,
						name: 'Edible',
					},
					yelpRating: {
						image: stars,
						alt: '4.5 stars',
						url: 'https://kylejorve.com',
					},
					hasYelp: true,
					feedType: 'listings',
					hasTripBuilder: true,
				}}
				listingsCategoryMap={listingsCategoryMap}
				data-testid='test-card'
			/>,
		);
		const card = screen.getByTestId('test-card');
		const tbButton = card.querySelector(
			`.${mediaStyles['tb-button']}`,
		) as HTMLButtonElement;
		const tbIcon = tbButton.querySelector('svg');

		await user.click(tbButton);

		expect(
			tbIcon?.getAttribute('data-prefix') === 'fas',
		).toBeTruthy();
	});
});

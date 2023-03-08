/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { DetailsType } from '../../types/details';
import Details from './Details';
import { LinkAsset } from '../Link';
import styles from './Details.module.css';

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
const yelp: DetailsType['yelpRating'] = {
	image: stars,
	alt: '4.5 stars',
	url: 'https://kylejorve.com',
};

describe('Details', () => {
	it('renders accommodation details', () => {
		const title = 'A Very Fancy Castle';
		const primaryCategory = {
			id: 0,
			name: 'Medieval Fantasy',
		};

		render(
			<Details
				details={{
					title,
					region,
					primaryCategory,
					yelpRating: yelp,
					hasYelp: true,
				}}
				type='accommodation'
				data-testid='test-details'
			/>,
		);

		const details = screen.getByTestId('test-details');
		const hasRegion = details.textContent?.includes(region);
		const hasTitle = details.textContent?.includes(title);
		const hasCategory = details.textContent?.includes(
			primaryCategory.name,
		);
		const hasYelp = !!details.querySelector(
			`.${styles['yelp-rating']}`,
		);
		const all = [hasRegion, hasTitle, hasCategory, hasYelp];

		expect(all.every((item) => item)).toBeTruthy();
	});

	it('renders restaurant details', () => {
		const title = 'A Very Tasty Restaurant';
		const primaryCategory = {
			id: 1,
			name: 'Edible',
		};

		render(
			<Details
				details={{
					title,
					region,
					primaryCategory,
					yelpRating: yelp,
					hasYelp: true,
					priceLevel: 3,
				}}
				type='restaurant'
				data-testid='test-details'
			/>,
		);

		const details = screen.getByTestId('test-details');
		const hasRegion = details.textContent?.includes(region);
		const hasTitle = details.textContent?.includes(title);
		const hasCategory = details.textContent?.includes(
			primaryCategory.name,
		);
		const hasYelp = !!details.querySelector(
			`.${styles['yelp-rating']}`,
		);
		const hasPriceScale = !!details.querySelector('.price-scale');
		const all = [
			hasRegion,
			hasTitle,
			hasCategory,
			hasYelp,
			hasPriceScale,
		];

		expect(all.every((item) => item)).toBeTruthy();
	});

	it('renders event details', () => {
		const title = 'A Very Cool Event';

		render(
			<Details
				details={{
					title,
					location,
					startDate: new Date('2023-02-01'),
					endDate: new Date('2023-05-02'),
					nextDate: new Date('2023-02-25'),
				}}
				type='events'
				data-testid='test-details'
			/>,
		);

		const details = screen.getByTestId('test-details');
		const hasLocation = details.textContent?.includes(location);
		const hasTitle = details.textContent?.includes(title);
		const hasDateBlock = !!details.querySelector('.date-mini');
		const hasDateRange = !!details.querySelector('.date-range');
		const all = [hasLocation, hasTitle, hasDateBlock, hasDateRange];

		expect(all.every((item) => item)).toBeTruthy();
	});

	it('renders tour details', () => {
		const title = 'A Very Fun Tour';

		render(
			<Details
				details={{
					title,
					region,
					categories,
					timeRange: 3.5,
					yelpRating: yelp,
					hasYelp: true,
				}}
				type='tour'
				data-testid='test-details'
			/>,
		);

		const details = screen.getByTestId('test-details');
		const hasTitle = details.textContent?.includes(title);
		const hasRegion = details.textContent?.includes(region);
		const hasCategories = categories.every((cat) =>
			details.textContent?.includes(cat.name),
		);
		const hasTimeRange =
			details.textContent?.includes('3 Hours 30 Mins.');
		const hasYelp = !!details.querySelector(
			`.${styles['yelp-rating']}`,
		);
		const all = [
			hasRegion,
			hasTitle,
			hasTimeRange,
			hasYelp,
			hasCategories,
		];

		expect(all.every((item) => item)).toBeTruthy();
	});

	it('renders trail details', () => {
		const title = 'A Very Long Trail';

		render(
			<Details
				details={{
					title,
					region,
					categories,
					distance: 5.5,
					difficulty: 'hard',
				}}
				type='trails'
				data-testid='test-details'
			/>,
		);

		const details = screen.getByTestId('test-details');
		const hasDifficulty = details.textContent
			?.toLowerCase()
			.includes('hard');
		const hasTitle = details.textContent?.includes(title);
		const hasRegion = details.textContent?.includes(region);
		const hasCategories = categories.every((cat) =>
			details.textContent?.includes(cat.name),
		);
		const hasDistance = details.textContent?.includes('5.5 Miles');
		const all = [
			hasRegion,
			hasTitle,
			hasDistance,
			hasDifficulty,
			hasCategories,
		];

		expect(all.every((item) => item)).toBeTruthy();
	});

	it('renders attraction details', () => {
		const title = 'A Very Attractive Attraction';

		render(
			<Details
				details={{
					title,
					region,
					categories,
					yelpRating: yelp,
					hasYelp: true,
				}}
				type='attraction'
				data-testid='test-details'
			/>,
		);

		const details = screen.getByTestId('test-details');
		const hasTitle = details.textContent?.includes(title);
		const hasRegion = details.textContent?.includes(region);
		const hasCategories = categories.every((cat) =>
			details.textContent?.includes(cat.name),
		);
		const hasYelp = !!details.querySelector(
			`.${styles['yelp-rating']}`,
		);
		const all = [hasTitle, hasRegion, hasCategories, hasYelp];

		expect(all.every((item) => item)).toBeTruthy();
	});

	it('renders blog details', () => {
		const title = `You're going to want to read this`;
		const primaryCategory = {
			id: 6,
			name: 'Must Read',
		};

		render(
			<Details
				details={{
					primaryCategory,
					title,
					publishDate: new Date('2023-02-01T21:00:41.525Z'),
					description,
				}}
				type='blogs'
				data-testid='test-details'
			/>,
		);

		const details = screen.getByTestId('test-details');
		const hasCategory = details.textContent?.includes(
			primaryCategory.name,
		);
		const hasTitle = details.textContent?.includes(title);
		const hasPublishDate =
			details.textContent?.includes('Feb 1 2023');
		const hasDescription =
			details.textContent?.includes(description);
		const all = [
			hasCategory,
			hasTitle,
			hasPublishDate,
			hasDescription,
		];

		expect(all.every((item) => item)).toBeTruthy();
	});

	it('renders offer details', () => {
		const title = 'A Very Exclusive Offer';

		render(
			<Details
				details={{
					title,
					location,
					startDate: new Date('2023-02-01T21:00:41.525Z'),
					endDate: new Date('2023-05-02T21:00:41.525Z'),
				}}
				type='offers'
				data-testid='test-details'
			/>,
		);

		const details = screen.getByTestId('test-details');
		const hasTitle = details.textContent?.includes(title);
		const hasLocation = details.textContent?.includes(location);
		const hasValidDate =
			details.textContent?.includes('Feb 1, 2023') &&
			details.textContent?.includes('May 2, 2023');
		const all = [hasTitle, hasLocation, hasValidDate];

		expect(all.every((item) => item)).toBeTruthy();
	});

	it('renders media gallery details', () => {
		const title = 'The Greatest Gallery';
		const credits = 'Klyve Gorber';

		render(
			<Details
				details={{
					title,
					description,
					credits,
				}}
				type='mediagallery'
				data-testid='test-details'
			/>,
		);

		const details = screen.getByTestId('test-details');
		const hasTitle = details.textContent?.includes(title);
		const hasDescription =
			details.textContent?.includes(description);
		const hasCredits = details.textContent?.includes(credits);
		const all = [hasTitle, hasDescription, hasCredits];

		expect(all.every((item) => item)).toBeTruthy();
	});

	it('renders an h3 tag', () => {
		const title = 'The Greatest Gallery';
		const credits = 'Klyve Gorber';

		render(
			<Details
				details={{
					title,
					heading: 3,
					description,
					credits,
				}}
				type='mediagallery'
				data-testid='test-details'
			/>,
		);

		const details = screen.getByTestId('test-details');
		const titleIsH3 =
			details.querySelector(`.${styles['detail-title']}`)
				?.tagName === 'H3';

		expect(titleIsH3).toBeTruthy();
	});

	it('renders a link', () => {
		const title = 'The Greatest Gallery';
		const credits = 'Klyve Gorber';

		render(
			<Details
				details={{
					title,
					link,
					description,
					credits,
				}}
				type='mediagallery'
				data-testid='test-details'
			/>,
		);

		const details = screen.getByTestId('test-details');
		const hasLink =
			details.querySelector('a')?.getAttribute('href') ===
			link.url;

		expect(hasLink).toBeTruthy();
	});
});

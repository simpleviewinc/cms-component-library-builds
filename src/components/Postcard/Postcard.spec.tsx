/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import userEvent from '@testing-library/user-event';
import Postcard from './Postcard';
import * as testData from '../../utils/test-data';
import styles from './Postcard.module.css';
import mediaStyles from '../SlideMedia/SlideMedia.module.css';
import { GenerateSourcesProps } from '../../hooks';
import { AssetType } from '../../types/data-types';

expect.extend(toHaveNoViolations);

jest.mock('use-resize-observer', () => ({
	__esModule: true,
	default: jest.fn(() => jest.fn()),
}));

const listingsCategoryMap = {
	accommodation: [1],
	restaurant: [2],
	attraction: [3],
	tour: [4],
};

const cloudinaryUrl =
	'https://assets.simpleviewinc.com/simpleview/image/upload/c_limit,h_250,q_75,w_300/v1/clients/base/2024_Simpleview_MKE_086__99ada467-2f7d-4424-bee0-5ec080a7e9b6.jpg';

const url: AssetType = {
	_id: '123',
	type: 'image',
	thumbnail: cloudinaryUrl,
};

const assetFormat: Omit<GenerateSourcesProps, 'asset'> = {
	defaultSize: {
		width: 120,
		aspect: 100 / 125,
	},
	sizes: [
		{
			minScreenWidth: '1000px',
			width: 400,
			aspect: 375 / 250,
		},
		{
			minScreenWidth: '600px',
			width: 250,
			aspect: 225 / 225,
		},
	],
	defaultFormat: 'jpg',
	formats: ['avif', 'webp', 'jpg'],
	gravity: { x: 1100, y: 600 },
};

describe('Postcard', () => {
	// it('renders hotel data', () => {
	// 	render(
	// 		<Postcard
	// 			data={{
	// 				...testData.accommodation,
	// 				hasTripBuilder: true,
	// 				asset: url,
	// 			}}
	// 			assetFormat={assetFormat}
	// 			listingsCategoryMap={listingsCategoryMap}
	// 			data-testid='test-postcard'
	// 		/>,
	// 	);
	// 	const postcard = screen.getByTestId('test-postcard');
	// 	const hasImage =
	// 		postcard
	// 			.querySelector('.img-cont .image')
	// 			?.getAttribute('src') ===
	// 		testData.accommodation.asset.thumbnail;
	// 	const hasTbButton = !!postcard.querySelector(
	// 		`.${mediaStyles['tb-button']}`,
	// 	);
	// 	const hasTitle = postcard.textContent?.includes(
	// 		testData.accommodation.title,
	// 	);
	// 	const hasRegionTag = postcard.textContent?.includes(
	// 		testData.accommodation.region!.title,
	// 	);
	// 	const hasCategory = postcard.textContent?.includes(
	// 		// @ts-expect-error We know this won't be null
	// 		testData.accommodation.subcats[0]!.title,
	// 	);
	// 	const hasRating = !!postcard.querySelector(`.${styles.rating}`);

	// 	expect(hasImage).toBeTruthy();
	// 	expect(hasTbButton).toBeTruthy();
	// 	expect(hasTitle).toBeTruthy();
	// 	expect(hasRegionTag).toBeTruthy();
	// 	expect(hasCategory).toBeTruthy();
	// 	expect(hasRating).toBeTruthy();
	// });

	// it('renders restaurant data', () => {
	// 	render(
	// 		<Postcard
	// 			data={{
	// 				...testData.restaurant,
	// 				hasTripBuilder: true,
	// 				asset: url,
	// 			}}
	// 			assetFormat={assetFormat}
	// 			listingsCategoryMap={listingsCategoryMap}
	// 			data-testid='test-postcard'
	// 		/>,
	// 	);
	// 	const postcard = screen.getByTestId('test-postcard');
	// 	const hasImage =
	// 		postcard
	// 			.querySelector('.img-cont .image')
	// 			?.getAttribute('src') ===
	// 		testData.restaurant.asset.thumbnail;
	// 	const hasTbButton = !!postcard.querySelector(
	// 		`.${mediaStyles['tb-button']}`,
	// 	);
	// 	const hasTitle = postcard.textContent?.includes(
	// 		testData.restaurant.title,
	// 	);
	// 	const hasRegion = postcard.textContent?.includes(
	// 		testData.restaurant.region!.title,
	// 	);
	// 	const hasRating = !!postcard.querySelector(`.${styles.rating}`);
	// 	const hasPriceScale = !!postcard.querySelector('.price-scale');

	// 	expect(hasImage).toBeTruthy();
	// 	expect(hasTbButton).toBeTruthy();
	// 	expect(hasTitle).toBeTruthy();
	// 	expect(hasRegion).toBeTruthy();
	// 	expect(hasRating).toBeTruthy();
	// 	expect(hasPriceScale).toBeTruthy();
	// });

	// it('renders event data', () => {
	// 	render(
	// 		<Postcard
	// 			data={{
	// 				...testData.event,
	// 				hasTripBuilder: true,
	// 				asset: url,
	// 			}}
	// 			assetFormat={assetFormat}
	// 			listingsCategoryMap={listingsCategoryMap}
	// 			data-testid='test-postcard'
	// 		/>,
	// 	);
	// 	const postcard = screen.getByTestId('test-postcard');
	// 	const hasImage =
	// 		postcard
	// 			.querySelector('.img-cont .image')
	// 			?.getAttribute('src') ===
	// 		testData.event.asset.thumbnail;
	// 	const hasTbButton = !!postcard.querySelector(
	// 		`.${mediaStyles['tb-button']}`,
	// 	);
	// 	const hasTitle = postcard.textContent?.includes(
	// 		testData.event.title,
	// 	);
	// 	const hasLocation = postcard.textContent?.includes(
	// 		testData.event.venue!.title,
	// 	);
	// 	const hasDateBlock = !!postcard.querySelector('.date-sticker');
	// 	const hasDateRange = !!postcard.querySelector('.date-range');

	// 	expect(hasImage).toBeTruthy();
	// 	expect(hasTbButton).toBeTruthy();
	// 	expect(hasTitle).toBeTruthy();
	// 	expect(hasLocation).toBeTruthy();
	// 	expect(hasDateBlock).toBeTruthy();
	// 	expect(hasDateRange).toBeTruthy();
	// });

	// it('renders tour data', () => {
	// 	render(
	// 		<Postcard
	// 			data={{
	// 				...testData.tour,
	// 				hasTripBuilder: true,
	// 				asset: url,
	// 			}}
	// 			assetFormat={assetFormat}
	// 			listingsCategoryMap={listingsCategoryMap}
	// 			data-testid='test-postcard'
	// 		/>,
	// 	);
	// 	const postcard = screen.getByTestId('test-postcard');
	// 	const hasImage =
	// 		postcard
	// 			.querySelector('.img-cont .image')
	// 			?.getAttribute('src') === testData.tour.asset.thumbnail;
	// 	const hasTbButton = !!postcard.querySelector(
	// 		`.${mediaStyles['tb-button']}`,
	// 	);
	// 	const hasRating = !!postcard.querySelector(`.${styles.rating}`);
	// 	const hasTitle = postcard.textContent?.includes(
	// 		testData.tour.title,
	// 	);
	// 	const hasRegion = postcard.textContent?.includes(
	// 		testData.tour.region!.title,
	// 	);
	// 	const hasTimeRange = postcard.textContent?.includes(
	// 		'3 Hours and 30 Mins.',
	// 	);
	// 	const hasCategories = testData.tour
	// 		.subcats!.slice(0, 2)
	// 		.every((cat) => postcard.textContent?.includes(cat.title));

	// 	expect(hasImage).toBeTruthy();
	// 	expect(hasTbButton).toBeTruthy();
	// 	expect(hasRating).toBeTruthy();
	// 	expect(hasTitle).toBeTruthy();
	// 	expect(hasRegion).toBeTruthy();
	// 	expect(hasTimeRange).toBeTruthy();
	// 	expect(hasCategories).toBeTruthy();
	// });

	// it('renders trail data', () => {
	// 	render(
	// 		<Postcard
	// 			data={{
	// 				...testData.trail,
	// 				asset: url,
	// 			}}
	// 			assetFormat={assetFormat}
	// 			listingsCategoryMap={listingsCategoryMap}
	// 			data-testid='test-postcard'
	// 		/>,
	// 	);
	// 	const postcard = screen.getByTestId('test-postcard');
	// 	const hasImage =
	// 		postcard
	// 			.querySelector('.img-cont .image')
	// 			?.getAttribute('src') ===
	// 		testData.trail.asset.thumbnail;
	// 	const hasTitle = postcard.textContent?.includes(
	// 		testData.trail.title,
	// 	);
	// 	const hasRegion = postcard.textContent?.includes(
	// 		testData.trail.region!.title,
	// 	);
	// 	const hasDistance = postcard.textContent?.includes('2.5 Miles');
	// 	const hasDifficulty = postcard.textContent
	// 		?.toLowerCase()
	// 		.includes('moderate');
	// 	const hasCategories = testData.trail
	// 		.tags!.slice(0, 2)
	// 		.every((tag) => postcard.textContent?.includes(tag.title));

	// 	expect(hasImage).toBeTruthy();
	// 	expect(hasTitle).toBeTruthy();
	// 	expect(hasRegion).toBeTruthy();
	// 	expect(hasDistance).toBeTruthy();
	// 	expect(hasCategories).toBeTruthy();
	// 	expect(hasDifficulty).toBeTruthy();
	// });

	// it('renders attraction data', () => {
	// 	render(
	// 		<Postcard
	// 			data={{
	// 				...testData.attraction,
	// 				asset: url,
	// 			}}
	// 			assetFormat={assetFormat}
	// 			listingsCategoryMap={listingsCategoryMap}
	// 			data-testid='test-postcard'
	// 		/>,
	// 	);
	// 	const postcard = screen.getByTestId('test-postcard');
	// 	const hasImage =
	// 		postcard
	// 			.querySelector('.img-cont .image')
	// 			?.getAttribute('src') ===
	// 		testData.attraction.asset.thumbnail;
	// 	const hasTitle = postcard.textContent?.includes(
	// 		testData.attraction.title,
	// 	);
	// 	const hasRegion = postcard.textContent?.includes(
	// 		testData.attraction.region!.title,
	// 	);
	// 	const hasCategories = testData.attraction
	// 		.subcats!.slice(0, 2)
	// 		.every((cat) => postcard.textContent?.includes(cat.title));
	// 	const hasRating = !!postcard.querySelector(`.${styles.rating}`);
	// 	const hasPriceScale = !!postcard.querySelector('.price-scale');

	// 	expect(hasImage).toBeTruthy();
	// 	expect(hasTitle).toBeTruthy();
	// 	expect(hasRegion).toBeTruthy();
	// 	expect(hasCategories).toBeTruthy();
	// 	expect(hasRating).toBeTruthy();
	// 	expect(hasPriceScale).toBeTruthy();
	// });

	// it('renders blog data', () => {
	// 	render(
	// 		<Postcard
	// 			data={{
	// 				...testData.blog,
	// 				asset: url,
	// 			}}
	// 			assetFormat={assetFormat}
	// 			listingsCategoryMap={listingsCategoryMap}
	// 			data-testid='test-postcard'
	// 		/>,
	// 	);
	// 	const postcard = screen.getByTestId('test-postcard');
	// 	const hasImage =
	// 		postcard
	// 			.querySelector('.img-cont .image')
	// 			?.getAttribute('src') === testData.blog.asset.thumbnail;
	// 	const hasTitle = postcard.textContent?.includes(
	// 		testData.blog.title,
	// 	);
	// 	const hasCategory = postcard.textContent?.includes(
	// 		// @ts-expect-error we know it's not undefined
	// 		testData.blog.cats[0].title,
	// 	);
	// 	const hasDate = postcard.textContent?.includes(
	// 		'February 13, 2023',
	// 	);
	// 	const hasDescription = postcard.textContent?.includes(
	// 		testData.blog.teaser!.slice(0, 80),
	// 	);

	// 	expect(hasImage).toBeTruthy();
	// 	expect(hasTitle).toBeTruthy();
	// 	expect(hasCategory).toBeTruthy();
	// 	expect(hasDate).toBeTruthy();
	// 	expect(hasDescription).toBeTruthy();
	// });

	// it('renders offer data', () => {
	// 	render(
	// 		<Postcard
	// 			data={{
	// 				...testData.offer,
	// 				hasTripBuilder: true,
	// 				asset: url,
	// 			}}
	// 			assetFormat={assetFormat}
	// 			listingsCategoryMap={listingsCategoryMap}
	// 			data-testid='test-postcard'
	// 		/>,
	// 	);
	// 	const postcard = screen.getByTestId('test-postcard');
	// 	const hasImage =
	// 		postcard
	// 			.querySelector('.img-cont .image')
	// 			?.getAttribute('src') ===
	// 		testData.offer.asset.thumbnail;
	// 	const hasTbButton = !!postcard.querySelector(
	// 		`.${mediaStyles['tb-button']}`,
	// 	);
	// 	const hasTitle = postcard.textContent?.includes(
	// 		testData.offer.title,
	// 	);
	// 	const hasLocation = testData.offer.listings!.every((listing) =>
	// 		postcard.textContent?.includes(listing.title),
	// 	);
	// 	const hasValidDate =
	// 		postcard.textContent?.includes('Feb 13, 2023') &&
	// 		postcard.textContent?.includes('Feb 15, 2023');

	// 	expect(hasImage).toBeTruthy();
	// 	expect(hasTbButton).toBeTruthy();
	// 	expect(hasTitle).toBeTruthy();
	// 	expect(hasLocation).toBeTruthy();
	// 	expect(hasValidDate).toBeTruthy();
	// });

	// it('renders media gallery data', () => {
	// 	render(
	// 		<Postcard
	// 			data={{
	// 				...testData.mediaGallery,
	// 				asset: url,
	// 			}}
	// 			assetFormat={assetFormat}
	// 			listingsCategoryMap={listingsCategoryMap}
	// 			data-testid='test-postcard'
	// 		/>,
	// 	);
	// 	const postcard = screen.getByTestId('test-postcard');
	// 	const hasImage =
	// 		postcard
	// 			.querySelector('.img-cont .image')
	// 			?.getAttribute('src') ===
	// 		testData.mediaGallery.asset.thumbnail;
	// 	const hasTitle = postcard.textContent?.includes(
	// 		testData.mediaGallery.title,
	// 	);
	// 	const hasDescription = postcard.textContent?.includes(
	// 		testData.mediaGallery.description!.slice(0, 80),
	// 	);
	// 	const hasCredits = postcard.textContent?.includes(
	// 		testData.mediaGallery.credit!,
	// 	);

	// 	expect(hasImage).toBeTruthy();
	// 	expect(hasTitle).toBeTruthy();
	// 	expect(hasDescription).toBeTruthy();
	// 	expect(hasCredits).toBeTruthy();
	// });

	it('renders a sponsored postcard', () => {
		render(
			<Postcard
				data={{
					...testData.restaurant,
					isDTN: true,
					asset: url,
				}}
				assetFormat={assetFormat}
				listingsCategoryMap={listingsCategoryMap}
				data-testid='test-postcard'
			/>,
		);
		const postcard = screen.getByTestId('test-postcard');
		const hasSponsoredText = postcard.textContent
			?.toLowerCase()
			.includes('sponsored');

		expect(hasSponsoredText).toBeTruthy();
	});

	it('renders an h3 tag', () => {
		render(
			<Postcard
				data={{
					...testData.slide,
					asset: url,
				}}
				assetFormat={assetFormat}
				listingsCategoryMap={listingsCategoryMap}
				data-testid='test-postcard'
				heading={3}
			/>,
		);
		const postcard = screen.getByTestId('test-postcard');
		const titleIsH3 =
			postcard.querySelector(`.${styles.title}`)?.tagName ===
			'H3';

		expect(titleIsH3).toBeTruthy();
	});

	it('renders links', () => {
		render(
			<Postcard
				data={{
					...testData.restaurant,
					asset: url,
				}}
				assetFormat={assetFormat}
				listingsCategoryMap={listingsCategoryMap}
				data-testid='test-postcard'
			/>,
		);
		const postcard = screen.getByTestId('test-postcard');
		const hasLinks = Array.from(
			postcard.querySelectorAll(
				`${styles['postcard-title']} a, .img-cont a`,
			),
		).every(
			(a) =>
				a.getAttribute('href') ===
				testData.restaurant.link?.url,
		);

		expect(hasLinks).toBeTruthy();
	});

	// it('renders a video button', () => {
	// 	render(
	// 		<Postcard
	// 			data={{
	// 				...testData.video,
	// 				asset: url,
	// 			}}
	// 			assetFormat={assetFormat}
	// 			listingsCategoryMap={listingsCategoryMap}
	// 			data-testid='test-postcard'
	// 		/>,
	// 	);
	// 	const postcard = screen.getByTestId('test-postcard');
	// 	const hasVideoButton = !!postcard.querySelector(
	// 		`.${mediaStyles['play-button']}`,
	// 	);

	// 	expect(hasVideoButton).toBeTruthy();
	// });

	it('toggles the Tripbuilder button', async () => {
		const user = userEvent.setup();

		render(
			<Postcard
				data={{
					...testData.restaurant,
					hasTripBuilder: true,
				}}
				assetFormat={assetFormat}
				listingsCategoryMap={listingsCategoryMap}
				data-testid='test-postcard'
			/>,
		);
		const postcard = screen.getByTestId('test-postcard');
		const tbButton = postcard.querySelector(
			`.${mediaStyles['tb-button']}`,
		) as HTMLButtonElement;
		const tbIcon = tbButton.querySelector('svg');

		await user.click(tbButton);

		expect(
			tbIcon?.getAttribute('data-prefix') === 'fas',
		).toBeTruthy();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<Postcard
				data={{
					...testData.slide,
					asset: url,
				}}
				assetFormat={assetFormat}
				listingsCategoryMap={listingsCategoryMap}
				data-testid='test-postcard'
			/>,
		);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});
});

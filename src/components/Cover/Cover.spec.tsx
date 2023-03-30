/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Cover from './Cover';
import * as testData from '../../utils/test-data';
import styles from './Cover.module.css';
import mediaStyles from '../SlideMedia/SlideMedia.module.css';

const listingsCategoryMap = {
	accommodation: [1],
	restaurant: [2],
	attraction: [3],
	tour: [4],
};

describe('Cover', () => {
	it('renders hotel data', () => {
		render(
			<Cover
				data={{
					...testData.accommodation,
					hasTripBuilder: true,
				}}
				listingsCategoryMap={listingsCategoryMap}
				data-testid='test-cover'
			/>,
		);
		const cover = screen.getByTestId('test-cover');
		const hasImage =
			cover
				.querySelector('.img-cont .image')
				?.getAttribute('src') ===
			testData.accommodation.asset.thumbnail;
		const hasTbButton = !!cover.querySelector(
			`.${mediaStyles['tb-button']}`,
		);
		const hasTitle = cover.textContent?.includes(
			testData.accommodation.title,
		);
		const hasCategory = cover.textContent?.includes(
			// @ts-expect-error this is test data, we know it won't be undefined
			testData.accommodation.subcats[0].title,
		);
		const hasRating = !!cover.querySelector(`.${styles.rating}`);
		const all = [
			hasImage,
			hasTbButton,
			hasTitle,
			hasCategory,
			hasRating,
		];

		expect(all.every((item) => item)).toBeTruthy();
	});

	it('renders restaurant data', () => {
		render(
			<Cover
				data={{
					...testData.restaurant,
					hasTripBuilder: true,
				}}
				listingsCategoryMap={listingsCategoryMap}
				data-testid='test-cover'
			/>,
		);
		const cover = screen.getByTestId('test-cover');
		const hasImage =
			cover
				.querySelector('.img-cont .image')
				?.getAttribute('src') ===
			testData.restaurant.asset.thumbnail;
		const hasTbButton = !!cover.querySelector(
			`.${mediaStyles['tb-button']}`,
		);
		const hasTitle = cover.textContent?.includes(
			testData.restaurant.title,
		);
		const hasCategory = cover.textContent?.includes(
			// @ts-expect-error this is test data, we know it won't be undefined
			testData.restaurant.subcats[0].title,
		);
		const hasRating = !!cover.querySelector(`.${styles.rating}`);
		const hasPriceScale = !!cover.querySelector('.price-scale');
		const all = [
			hasImage,
			hasTbButton,
			hasTitle,
			hasCategory,
			hasRating,
			hasPriceScale,
		];

		expect(all.every((item) => item)).toBeTruthy();
	});

	it('renders event data', () => {
		render(
			<Cover
				data={{
					...testData.event,
					hasTripBuilder: true,
				}}
				listingsCategoryMap={listingsCategoryMap}
				data-testid='test-cover'
			/>,
		);
		const cover = screen.getByTestId('test-cover');
		const hasImage =
			cover
				.querySelector('.img-cont .image')
				?.getAttribute('src') ===
			testData.event.asset.thumbnail;
		const hasTbButton = !!cover.querySelector(
			`.${mediaStyles['tb-button']}`,
		);
		const hasTitle = cover.textContent?.includes(
			testData.event.title,
		);
		const hasLocation = cover.textContent?.includes(
			testData.event.venue!.title,
		);
		const hasDateBlock = !!cover.querySelector('.date-mini');
		const hasDateRange = !!cover.querySelector('.date-range');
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
		render(
			<Cover
				data={{
					...testData.tour,
					hasTripBuilder: true,
				}}
				listingsCategoryMap={listingsCategoryMap}
				data-testid='test-cover'
			/>,
		);
		const cover = screen.getByTestId('test-cover');
		const hasImage =
			cover
				.querySelector('.img-cont .image')
				?.getAttribute('src') === testData.tour.asset.thumbnail;
		const hasTbButton = !!cover.querySelector(
			`.${mediaStyles['tb-button']}`,
		);
		const hasTitle = cover.textContent?.includes(
			testData.tour.title,
		);
		const hasRegion = cover.textContent?.includes(
			testData.tour.region!.title,
		);
		const hasTimeRange = cover.textContent?.includes(
			'3 Hours and 30 Mins.',
		);
		const hasCategories = testData.tour.subcats!.every((cat) =>
			cover.textContent?.includes(cat.title),
		);
		const all = [
			hasImage,
			hasTbButton,
			hasTitle,
			hasRegion,
			hasTimeRange,
			hasCategories,
		];

		expect(all.every((item) => item)).toBeTruthy();
	});

	it('renders trail data', () => {
		render(
			<Cover
				data={testData.trail}
				listingsCategoryMap={listingsCategoryMap}
				data-testid='test-cover'
			/>,
		);
		const cover = screen.getByTestId('test-cover');
		const hasImage =
			cover
				.querySelector('.img-cont .image')
				?.getAttribute('src') ===
			testData.trail.asset.thumbnail;
		const hasTitle = cover.textContent?.includes(
			testData.trail.title,
		);
		const hasRegion = cover.textContent?.includes(
			testData.trail.region!.title,
		);
		const hasDistance = cover.textContent?.includes('2.5 Miles');
		const hasDifficulty = cover.textContent
			?.toLowerCase()
			.includes('moderate');
		const hasCategories = testData.trail.tags!.every((tag) =>
			cover.textContent?.includes(tag.title),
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
		render(
			<Cover
				data={testData.attraction}
				listingsCategoryMap={listingsCategoryMap}
				data-testid='test-cover'
			/>,
		);
		const cover = screen.getByTestId('test-cover');
		const hasImage =
			cover
				.querySelector('.img-cont .image')
				?.getAttribute('src') ===
			testData.attraction.asset.thumbnail;
		const hasTitle = cover.textContent?.includes(
			testData.attraction.title,
		);
		const hasRegion = cover.textContent?.includes(
			testData.attraction.region!.title,
		);
		const hasCategories = testData.attraction.subcats!.every(
			(cat) => cover.textContent?.includes(cat.title),
		);
		const hasRating = !!cover.querySelector(`.${styles.rating}`);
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
		render(
			<Cover
				data={testData.blog}
				listingsCategoryMap={listingsCategoryMap}
				data-testid='test-cover'
			/>,
		);
		const cover = screen.getByTestId('test-cover');
		const hasImage =
			cover
				.querySelector('.img-cont .image')
				?.getAttribute('src') === testData.blog.asset.thumbnail;
		const hasTitle = cover.textContent?.includes(
			testData.blog.title,
		);
		const hasCategory = testData.blog.cats!.every((cat) =>
			cover.textContent?.includes(cat.title),
		);
		const hasDate = cover.textContent?.includes('Feb 13 2023');
		const all = [hasImage, hasTitle, hasCategory, hasDate];

		expect(all.every((item) => item)).toBeTruthy();
	});

	it('renders offer data', () => {
		render(
			<Cover
				data={{
					...testData.offer,
					hasTripBuilder: true,
				}}
				listingsCategoryMap={listingsCategoryMap}
				data-testid='test-cover'
			/>,
		);
		const cover = screen.getByTestId('test-cover');
		const hasImage =
			cover
				.querySelector('.img-cont .image')
				?.getAttribute('src') ===
			testData.offer.asset.thumbnail;
		const hasTbButton = !!cover.querySelector(
			`.${mediaStyles['tb-button']}`,
		);
		const hasTitle = cover.textContent?.includes(
			testData.offer.title,
		);
		const hasLocation = testData.offer.listings!.every((listing) =>
			cover.textContent?.includes(listing.title),
		);
		const hasValidDate =
			cover.textContent?.includes('Feb 13, 2023') &&
			cover.textContent?.includes('Feb 15, 2023');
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
		render(
			<Cover
				data={testData.mediaGallery}
				listingsCategoryMap={listingsCategoryMap}
				data-testid='test-cover'
			/>,
		);
		const cover = screen.getByTestId('test-cover');
		const hasImage =
			cover
				.querySelector('.img-cont .image')
				?.getAttribute('src') ===
			testData.mediaGallery.asset.thumbnail;
		const hasTitle = cover.textContent?.includes(
			testData.mediaGallery.title,
		);
		const hasCredits = cover.textContent?.includes(
			testData.mediaGallery.credit!,
		);
		const all = [hasImage, hasTitle, hasCredits];

		expect(all.every((item) => item)).toBeTruthy();
	});

	it('renders an h3 tag', () => {
		render(
			<Cover
				data={testData.restaurant}
				listingsCategoryMap={listingsCategoryMap}
				data-testid='test-cover'
				heading={3}
			/>,
		);
		const cover = screen.getByTestId('test-cover');
		const titleIsH3 =
			cover.querySelector(`.${styles['cover-title']}`)
				?.tagName === 'H3';

		expect(titleIsH3).toBeTruthy();
	});

	it('renders links', () => {
		render(
			<Cover
				data={testData.restaurant}
				listingsCategoryMap={listingsCategoryMap}
				data-testid='test-cover'
			/>,
		);
		const cover = screen.getByTestId('test-cover');
		const hasLinks = Array.from(
			cover.querySelectorAll(
				`${styles['card-title']} a, .img-cont a`,
			),
		).every(
			(a) =>
				a.getAttribute('href') ===
				testData.restaurant.link?.url,
		);

		expect(hasLinks).toBeTruthy();
	});

	it('renders a video button', () => {
		render(
			<Cover
				data={testData.video}
				listingsCategoryMap={listingsCategoryMap}
				data-testid='test-cover'
			/>,
		);
		const cover = screen.getByTestId('test-cover');
		const hasVideoButton = !!cover.querySelector(
			`.${mediaStyles['play-button']}`,
		);

		expect(hasVideoButton).toBeTruthy();
	});

	it('toggles the Tripbuilder button', async () => {
		const user = userEvent.setup();

		render(
			<Cover
				data={{
					...testData.restaurant,
					hasTripBuilder: true,
				}}
				listingsCategoryMap={listingsCategoryMap}
				data-testid='test-cover'
			/>,
		);
		const cover = screen.getByTestId('test-cover');
		const tbButton = cover.querySelector(
			`.${mediaStyles['tb-button']}`,
		) as HTMLButtonElement;
		const tbIcon = tbButton.querySelector('svg');

		await user.click(tbButton);

		expect(
			tbIcon?.getAttribute('data-prefix') === 'fas',
		).toBeTruthy();
	});
});

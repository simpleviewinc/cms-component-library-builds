/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Card from './Card';
import * as testData from '../../utils/test-data';
import styles from './Card.module.css';
import mediaStyles from '../SlideMedia/SlideMedia.module.css';

const listingsCategoryMap = {
	accommodation: [1],
	restaurant: [2],
	attraction: [3],
	tour: [4],
};

describe('Card', () => {
	it('renders hotel data', () => {
		render(
			<Card
				data={{
					...testData.accommodation,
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
				?.getAttribute('src') ===
			testData.accommodation.asset.thumbnail;
		const hasTbButton = !!card.querySelector(
			`.${mediaStyles['tb-button']}`,
		);
		const hasTitle = card.textContent?.includes(
			testData.accommodation.title,
		);
		const hasRegionTag = card.textContent?.includes(
			testData.accommodation.region!.title,
		);
		const hasCategory = card.textContent?.includes(
			testData.accommodation.primary_cat!.title,
		);
		const hasRating = !!card.querySelector(`.${styles.rating}`);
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
		render(
			<Card
				data={{
					...testData.restaurant,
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
				?.getAttribute('src') ===
			testData.restaurant.asset.thumbnail;
		const hasTbButton = !!card.querySelector(
			`.${mediaStyles['tb-button']}`,
		);
		const hasTitle = card.textContent?.includes(
			testData.restaurant.title,
		);
		const hasRegion = card.textContent?.includes(
			testData.restaurant.region!.title,
		);
		const hasCategoryTag = card.textContent?.includes(
			testData.restaurant.primary_cat!.title,
		);
		const hasRating = !!card.querySelector(`.${styles.rating}`);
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
		render(
			<Card
				data={{
					...testData.event,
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
				?.getAttribute('src') ===
			testData.event.asset.thumbnail;
		const hasTbButton = !!card.querySelector(
			`.${mediaStyles['tb-button']}`,
		);
		const hasTitle = card.textContent?.includes(
			testData.event.title,
		);
		const hasLocation = card.textContent?.includes(
			testData.event.venue!.title,
		);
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
		render(
			<Card
				data={{
					...testData.tour,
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
				?.getAttribute('src') === testData.tour.asset.thumbnail;
		const hasTbButton = !!card.querySelector(
			`.${mediaStyles['tb-button']}`,
		);
		const hasRating = !!card.querySelector(`.${styles.rating}`);
		const hasTitle = card.textContent?.includes(
			testData.tour.title,
		);
		const hasRegion = card.textContent?.includes(
			testData.tour.region!.title,
		);
		const hasTimeRange = card.textContent?.includes(
			'3 Hours and 30 Mins.',
		);
		const hasCategories = testData.tour.subcats!.every((cat) =>
			card.textContent?.includes(cat.title),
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
		render(
			<Card
				data={testData.trail}
				listingsCategoryMap={listingsCategoryMap}
				data-testid='test-card'
			/>,
		);
		const card = screen.getByTestId('test-card');
		const hasImage =
			card
				.querySelector('.img-cont .image')
				?.getAttribute('src') ===
			testData.trail.asset.thumbnail;
		const hasTitle = card.textContent?.includes(
			testData.trail.title,
		);
		const hasRegion = card.textContent?.includes(
			testData.trail.region!.title,
		);
		const hasDistance = card.textContent?.includes('2.5 Miles');
		const hasDifficulty = card.textContent
			?.toLowerCase()
			.includes('moderate');
		const hasCategories = testData.trail.tags!.every((tag) =>
			card.textContent?.includes(tag.title),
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
			<Card
				data={testData.attraction}
				listingsCategoryMap={listingsCategoryMap}
				data-testid='test-card'
			/>,
		);
		const card = screen.getByTestId('test-card');
		const hasImage =
			card
				.querySelector('.img-cont .image')
				?.getAttribute('src') ===
			testData.attraction.asset.thumbnail;
		const hasTitle = card.textContent?.includes(
			testData.attraction.title,
		);
		const hasRegion = card.textContent?.includes(
			testData.attraction.region!.title,
		);
		const hasCategories = testData.attraction.subcats!.every(
			(cat) => card.textContent?.includes(cat.title),
		);
		const hasRating = !!card.querySelector(`.${styles.rating}`);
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
			<Card
				data={testData.blog}
				listingsCategoryMap={listingsCategoryMap}
				data-testid='test-card'
			/>,
		);
		const card = screen.getByTestId('test-card');
		const hasImage =
			card
				.querySelector('.img-cont .image')
				?.getAttribute('src') === testData.blog.asset.thumbnail;
		const hasTitle = card.textContent?.includes(
			testData.blog.title,
		);
		const hasCategory = testData.blog.cats!.every((cat) =>
			card.textContent?.includes(cat.title),
		);
		const hasDate = card.textContent?.includes('Feb 13 2023');
		const hasDescription = card.textContent?.includes(
			testData.blog.teaser!,
		);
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
		render(
			<Card
				data={{
					...testData.offer,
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
				?.getAttribute('src') ===
			testData.offer.asset.thumbnail;
		const hasTbButton = !!card.querySelector(
			`.${mediaStyles['tb-button']}`,
		);
		const hasTitle = card.textContent?.includes(
			testData.offer.title,
		);
		const hasLocation = testData.offer.listings!.every((listing) =>
			card.textContent?.includes(listing.title),
		);
		const hasValidDate =
			card.textContent?.includes('Feb 13, 2023') &&
			card.textContent?.includes('Feb 15, 2023');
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
			<Card
				data={testData.mediaGallery}
				listingsCategoryMap={listingsCategoryMap}
				data-testid='test-card'
			/>,
		);
		const card = screen.getByTestId('test-card');
		const hasImage =
			card
				.querySelector('.img-cont .image')
				?.getAttribute('src') ===
			testData.mediaGallery.asset.thumbnail;
		const hasTitle = card.textContent?.includes(
			testData.mediaGallery.title,
		);
		const hasDescription = card.textContent?.includes(
			testData.mediaGallery.description!,
		);
		const hasCredits = card.textContent?.includes(
			testData.mediaGallery.credit!,
		);
		const all = [hasImage, hasTitle, hasDescription, hasCredits];

		expect(all.every((item) => item)).toBeTruthy();
	});

	it('renders a sponsored card', () => {
		render(
			<Card
				data={{
					...testData.restaurant,
					isDTN: true,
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
		render(
			<Card
				data={testData.restaurant}
				listingsCategoryMap={listingsCategoryMap}
				data-testid='test-card'
				heading={3}
			/>,
		);
		const card = screen.getByTestId('test-card');
		const titleIsH3 =
			card.querySelector(`.${styles['card-title']}`)?.tagName ===
			'H3';

		expect(titleIsH3).toBeTruthy();
	});

	it('renders links', () => {
		render(
			<Card
				data={testData.restaurant}
				listingsCategoryMap={listingsCategoryMap}
				data-testid='test-card'
			/>,
		);
		const card = screen.getByTestId('test-card');
		const hasLinks = Array.from(
			card.querySelectorAll(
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
			<Card
				data={testData.video}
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
					...testData.restaurant,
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

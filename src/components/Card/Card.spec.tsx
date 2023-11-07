/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, toHaveNoViolations } from 'jest-axe';
import Card from './Card';
import * as testData from '../../utils/test-data';
import styles from './Card.module.css';
import mediaStyles from '../SlideMedia/SlideMedia.module.css';

expect.extend(toHaveNoViolations);

describe('Card', () => {
	it('renders hotel data', () => {
		render(
			<Card
				data={{
					...testData.accommodation,
					hasTripBuilder: true,
				}}
				listingsCategoryMap={testData.listingsCategoryMap}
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
			testData.accommodation.subcats![0].title,
		);
		const hasRating = !!card.querySelector(`.${styles.rating}`);

		expect(hasImage).toBeTruthy();
		expect(hasTbButton).toBeTruthy();
		expect(hasTitle).toBeTruthy();
		expect(hasRegionTag).toBeTruthy();
		expect(hasCategory).toBeTruthy();
		expect(hasRating).toBeTruthy();
	});

	it('renders restaurant data', () => {
		render(
			<Card
				data={{
					...testData.restaurant,
					hasTripBuilder: true,
				}}
				listingsCategoryMap={testData.listingsCategoryMap}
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
			testData.restaurant.subcats![0].title,
		);
		const hasRating = !!card.querySelector(`.${styles.rating}`);
		const hasPriceScale = !!card.querySelector('.price-scale');

		expect(hasImage).toBeTruthy();
		expect(hasTbButton).toBeTruthy();
		expect(hasTitle).toBeTruthy();
		expect(hasRegion).toBeTruthy();
		expect(hasCategoryTag).toBeTruthy();
		expect(hasRating).toBeTruthy();
		expect(hasPriceScale).toBeTruthy();
	});

	it('renders event data', () => {
		render(
			<Card
				data={{
					...testData.event,
					hasTripBuilder: true,
				}}
				listingsCategoryMap={testData.listingsCategoryMap}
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
		const hasDateBlock = !!card.querySelector('.date-sticker');
		const hasDateRange = !!card.querySelector('.date-range');

		expect(hasImage).toBeTruthy();
		expect(hasTbButton).toBeTruthy();
		expect(hasTitle).toBeTruthy();
		expect(hasLocation).toBeTruthy();
		expect(hasDateBlock).toBeTruthy();
		expect(hasDateRange).toBeTruthy();
	});

	it('renders tour data', () => {
		render(
			<Card
				data={{
					...testData.tour,
					hasTripBuilder: true,
				}}
				listingsCategoryMap={testData.listingsCategoryMap}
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
		const hasCategories = testData.tour
			.subcats!.slice(0, 2)
			.every((cat) => card.textContent?.includes(cat.title));

		expect(hasImage).toBeTruthy();
		expect(hasTbButton).toBeTruthy();
		expect(hasRating).toBeTruthy();
		expect(hasTitle).toBeTruthy();
		expect(hasRegion).toBeTruthy();
		expect(hasCategories).toBeTruthy();
	});

	it('renders trail data', () => {
		render(
			<Card
				data={testData.trail}
				listingsCategoryMap={testData.listingsCategoryMap}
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
		const hasCategories = testData.trail
			.tags!.slice(0, 2)
			.every((tag) => card.textContent?.includes(tag.title));

		expect(hasImage).toBeTruthy();
		expect(hasTitle).toBeTruthy();
		expect(hasRegion).toBeTruthy();
		expect(hasDistance).toBeTruthy();
		expect(hasCategories).toBeTruthy();
		expect(hasDifficulty).toBeTruthy();
	});

	it('renders attraction data', () => {
		render(
			<Card
				data={testData.attraction}
				listingsCategoryMap={testData.listingsCategoryMap}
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
		const hasCategories = testData.attraction
			.subcats!.slice(0, 2)
			.every((cat) => card.textContent?.includes(cat.title));
		const hasRating = !!card.querySelector(`.${styles.rating}`);

		expect(hasImage).toBeTruthy();
		expect(hasTitle).toBeTruthy();
		expect(hasRegion).toBeTruthy();
		expect(hasCategories).toBeTruthy();
		expect(hasRating).toBeTruthy();
	});

	it('renders blog data', () => {
		render(
			<Card
				data={testData.blog}
				listingsCategoryMap={testData.listingsCategoryMap}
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

		const hasCategory = testData.blog.cats
			?.splice(0, 1)
			.every((cat) => {
				return card.textContent?.includes(cat.title);
			});
		const hasDescription = card.textContent?.includes(
			testData.blog.teaser!,
		);

		expect(hasImage).toBeTruthy();
		expect(hasTitle).toBeTruthy();
		expect(hasCategory).toBeTruthy();
		expect(hasDescription).toBeTruthy();
	});

	it('renders offer data', () => {
		render(
			<Card
				data={{
					...testData.offer,
					hasTripBuilder: true,
				}}
				listingsCategoryMap={testData.listingsCategoryMap}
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

		expect(hasImage).toBeTruthy();
		expect(hasTbButton).toBeTruthy();
		expect(hasTitle).toBeTruthy();
		expect(hasLocation).toBeTruthy();
		expect(hasValidDate).toBeTruthy();
	});

	it('renders media gallery data', () => {
		render(
			<Card
				data={testData.mediaGallery}
				listingsCategoryMap={testData.listingsCategoryMap}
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

		expect(hasImage).toBeTruthy();
		expect(hasTitle).toBeTruthy();
		expect(hasDescription).toBeTruthy();
		expect(hasCredits).toBeTruthy();
	});

	it('renders a sponsored card', () => {
		render(
			<Card
				data={{
					...testData.restaurant,
					isDTN: true,
				}}
				listingsCategoryMap={testData.listingsCategoryMap}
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
				listingsCategoryMap={testData.listingsCategoryMap}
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
				listingsCategoryMap={testData.listingsCategoryMap}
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
				listingsCategoryMap={testData.listingsCategoryMap}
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
				listingsCategoryMap={testData.listingsCategoryMap}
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

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<Card
				data={{
					...testData.restaurant,
					hasTripBuilder: true,
				}}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-card'
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});

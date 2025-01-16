/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, toHaveNoViolations } from 'jest-axe';
import Cover from './Cover';
import * as testData from '../../utils/test-data';
import styles from './Cover.module.css';
import mediaStyles from '../SlideMedia/SlideMedia.module.css';

expect.extend(toHaveNoViolations);

describe('Cover', () => {
	it('renders hotel data', () => {
		render(
			<Cover
				data={{
					...testData.accommodation,
					hasTripBuilder: true,
				}}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-cover'
			/>,
		);
		const cover = screen.getByTestId('test-cover');
		const imageElement = cover.querySelector(
			`.${styles.image}`,
		) as HTMLDivElement;
		const hasTbButton = !!cover.querySelector(
			`.${styles['favorite-button']}`,
		);
		const hasTitle = cover.textContent?.includes(
			testData.accommodation.title,
		);
		const hasCategory = cover.textContent?.includes(
			// @ts-expect-error this is test data, we know it won't be undefined
			testData.accommodation.subcats[0].title,
		);
		const hasRating = !!cover.querySelector(`.${styles.rating}`);

		const gradient =
			'linear-gradient(180deg,rgba(0, 0, 0, 0) 0%,rgba(0, 0, 0, 0.55) 100%))';

		expect(imageElement).toHaveStyle(`background-image:
			${gradient}, url("${testData.accommodation.asset.thumbnail}")`);
		expect(hasTbButton).toBeTruthy();
		expect(hasTitle).toBeTruthy();
		expect(hasCategory).toBeTruthy();
		expect(hasRating).toBeTruthy();
	});

	it('renders restaurant data', () => {
		render(
			<Cover
				data={{
					...testData.restaurant,
					hasTripBuilder: true,
				}}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-cover'
			/>,
		);
		const cover = screen.getByTestId('test-cover');
		const imageElement = cover.querySelector(
			`.${styles.image}`,
		) as HTMLDivElement;
		const hasTbButton = !!cover.querySelector(
			`.${styles['favorite-button']}`,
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

		const gradient =
			'linear-gradient(180deg,rgba(0, 0, 0, 0) 0%,rgba(0, 0, 0, 0.55) 100%))';

		expect(imageElement).toHaveStyle(`background-image:
			${gradient}, url("${testData.restaurant.asset.thumbnail}")`);
		expect(hasTbButton).toBeTruthy();
		expect(hasTitle).toBeTruthy();
		expect(hasCategory).toBeTruthy();
		expect(hasRating).toBeTruthy();
		expect(hasPriceScale).toBeTruthy();
	});

	it('renders event data', () => {
		render(
			<Cover
				data={{
					...testData.event,
					hasTripBuilder: true,
				}}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-cover'
			/>,
		);
		const cover = screen.getByTestId('test-cover');
		const imageElement = cover.querySelector(
			`.${styles.image}`,
		) as HTMLDivElement;
		const hasTbButton = !!cover.querySelector(
			`.${styles['favorite-button']}`,
		);
		const hasTitle = cover.textContent?.includes(
			testData.event.title,
		);
		const hasLocation =
			testData.event.venue &&
			cover.textContent?.includes(testData.event.venue.title);
		const hasDateBlock = !!cover.querySelector('.date-sticker');
		const hasCategory =
			testData.event.cat &&
			cover.textContent?.includes(testData.event.cat.title);

		const gradient =
			'linear-gradient(180deg,rgba(0, 0, 0, 0) 0%,rgba(0, 0, 0, 0.55) 100%))';

		expect(imageElement).toHaveStyle(`background-image:
			${gradient}, url("${testData.event.asset.thumbnail}")`);
		expect(hasTbButton).toBeTruthy();
		expect(hasTitle).toBeTruthy();
		expect(hasLocation).toBeTruthy();
		expect(hasDateBlock).toBeTruthy();
		expect(hasCategory).toBeTruthy();
	});

	it('renders tour data', () => {
		render(
			<Cover
				data={{
					...testData.tour,
					hasTripBuilder: true,
				}}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-cover'
			/>,
		);
		const cover = screen.getByTestId('test-cover');
		const imageElement = cover.querySelector(
			`.${styles.image}`,
		) as HTMLDivElement;
		const hasTbButton = !!cover.querySelector(
			`.${styles['favorite-button']}`,
		);
		const hasTitle = cover.textContent?.includes(
			testData.tour.title,
		);
		const hasRegion =
			testData.tour.region &&
			cover.textContent?.includes(testData.tour.region.title);
		const hasTimeRange = cover.textContent?.includes(
			'3 Hours and 30 Mins.',
		);
		const hasCategory =
			testData.tour.subcats &&
			cover.textContent?.includes(testData.tour.subcats[0].title);

		const gradient =
			'linear-gradient(180deg,rgba(0, 0, 0, 0) 0%,rgba(0, 0, 0, 0.55) 100%))';

		expect(imageElement).toHaveStyle(`background-image:
			${gradient}, url("${testData.tour.asset.thumbnail}")`);
		expect(hasTbButton).toBeTruthy();
		expect(hasTitle).toBeTruthy();
		expect(hasRegion).toBeTruthy();
		expect(hasTimeRange).toBeTruthy();
		expect(hasCategory).toBeTruthy();
	});

	it('renders trail data', () => {
		render(
			<Cover
				data={testData.trail}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-cover'
			/>,
		);
		const cover = screen.getByTestId('test-cover');
		const imageElement = cover.querySelector(
			`.${styles.image}`,
		) as HTMLDivElement;
		const hasTitle = cover.textContent?.includes(
			testData.trail.title,
		);
		const hasRegion =
			testData.trail.region &&
			cover.textContent?.includes(testData.trail.region.title);
		const hasDistance = cover.textContent?.includes('2.5 Miles');
		const hasDifficulty = cover.textContent
			?.toLowerCase()
			.includes('moderate');

		const gradient =
			'linear-gradient(180deg,rgba(0, 0, 0, 0) 0%,rgba(0, 0, 0, 0.55) 100%))';

		expect(imageElement).toHaveStyle(`background-image:
			${gradient}, url("${testData.trail.asset.thumbnail}")`);
		expect(hasTitle).toBeTruthy();
		expect(hasRegion).toBeTruthy();
		expect(hasDistance).toBeTruthy();
		expect(hasDifficulty).toBeTruthy();
	});

	it('renders attraction data', () => {
		render(
			<Cover
				data={testData.attraction}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-cover'
			/>,
		);
		const cover = screen.getByTestId('test-cover');
		const imageElement = cover.querySelector(
			`.${styles.image}`,
		) as HTMLDivElement;
		const hasTitle = cover.textContent?.includes(
			testData.attraction.title,
		);
		const hasRegion =
			testData.attraction.region &&
			cover.textContent?.includes(
				testData.attraction.region.title,
			);
		const hasCategory =
			testData.attraction.subcats &&
			cover.textContent?.includes(
				testData.attraction.subcats[0].title,
			);
		const hasRating = !!cover.querySelector(`.${styles.rating}`);

		const gradient =
			'linear-gradient(180deg,rgba(0, 0, 0, 0) 0%,rgba(0, 0, 0, 0.55) 100%))';

		expect(imageElement).toHaveStyle(`background-image:
			${gradient}, url("${testData.attraction.asset.thumbnail}")`);
		expect(hasTitle).toBeTruthy();
		expect(hasRegion).toBeTruthy();
		expect(hasCategory).toBeTruthy();
		expect(hasRating).toBeTruthy();
	});

	it('renders blog data', () => {
		render(
			<Cover
				data={testData.blog}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-cover'
			/>,
		);
		const cover = screen.getByTestId('test-cover');
		const imageElement = cover.querySelector(
			`.${styles.image}`,
		) as HTMLDivElement;
		const hasTitle = cover.textContent?.includes(
			testData.blog.title,
		);
		const hasCategory =
			testData.blog.cats && cover.textContent?.includes(
				testData.blog.cats[0].title,
			);

		const gradient =
			'linear-gradient(180deg,rgba(0, 0, 0, 0) 0%,rgba(0, 0, 0, 0.55) 100%))';

		expect(imageElement).toHaveStyle(`background-image:
			${gradient}, url("${testData.blog.asset.thumbnail}")`);
		expect(hasTitle).toBeTruthy();
		expect(hasCategory).toBeTruthy();
	});

	it('renders offer data', () => {
		render(
			<Cover
				data={{
					...testData.offer,
					hasTripBuilder: true,
				}}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-cover'
			/>,
		);
		const cover = screen.getByTestId('test-cover');
				const imageElement = cover.querySelector(
					`.${styles.image}`,
				) as HTMLDivElement;
		const hasTbButton = !!cover.querySelector(
			`.${styles['favorite-button']}`,
		);
		const hasTitle = cover.textContent?.includes(
			testData.offer.title,
		);
		const hasLocation =
			testData.offer.listings && testData.offer.listings.every(
				(listing) => cover.textContent?.includes(listing.title),
			);
		const hasValidDate =
			cover.textContent?.includes('Feb 13, 2023') &&
			cover.textContent?.includes('Feb 15, 2023');

		const gradient =
			'linear-gradient(180deg,rgba(0, 0, 0, 0) 0%,rgba(0, 0, 0, 0.55) 100%))';

		expect(imageElement).toHaveStyle(`background-image:
			${gradient}, url("${testData.offer.asset.thumbnail}")`);
		expect(hasTbButton).toBeTruthy();
		expect(hasTitle).toBeTruthy();
		expect(hasLocation).toBeTruthy();
		expect(hasValidDate).toBeTruthy();
	});

	it('renders media gallery data', () => {
		render(
			<Cover
				data={testData.mediaGallery}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-cover'
			/>,
		);
		const cover = screen.getByTestId('test-cover');
		const imageElement = cover.querySelector(
			`.${styles.image}`,
		) as HTMLDivElement;
		const hasTitle = cover.textContent?.includes(
			testData.mediaGallery.title,
		);
		const hasAlbumCount =
			testData.mediaGallery.albumCount &&
			cover.textContent?.includes(
				`${testData.mediaGallery.albumCount}`,
			);

		const gradient =
			'linear-gradient(180deg,rgba(0, 0, 0, 0) 0%,rgba(0, 0, 0, 0.55) 100%))';

		expect(imageElement).toHaveStyle(`background-image:
			${gradient}, url("${testData.mediaGallery.asset.thumbnail}")`);
		expect(hasTitle).toBeTruthy();
		expect(hasAlbumCount).toBeTruthy();
	});

	it('renders an h3 tag', () => {
		render(
			<Cover
				data={testData.restaurant}
				listingsCategoryMap={testData.listingsCategoryMap}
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
				listingsCategoryMap={testData.listingsCategoryMap}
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
				listingsCategoryMap={testData.listingsCategoryMap}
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
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-cover'
			/>,
		);
		const cover = screen.getByTestId('test-cover');
		const tbButton = cover.querySelector(
			`.${styles['favorite-button']}`,
		) as HTMLButtonElement;
		const tbIcon = tbButton.querySelector('svg');

		await user.click(tbButton);

		expect(
			tbIcon?.getAttribute('data-prefix') === 'fas',
		).toBeTruthy();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<Cover
				data={{ ...testData.accommodation }}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-cover'
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});

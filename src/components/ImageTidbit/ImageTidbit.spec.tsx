/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, toHaveNoViolations } from 'jest-axe';
import ImageTidbit from './ImageTidbit';
import * as testData from '../../utils/test-data';
import styles from './ImageTidbit.module.css';
import mediaStyles from '../SlideMedia/SlideMedia.module.css';

expect.extend(toHaveNoViolations);

describe('ImageTidbit', () => {
	it('renders hotel data', () => {
		render(
			<ImageTidbit
				data={{
					...testData.accommodation,
					hasTripBuilder: true,
				}}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-image-tidbit'
			/>,
		);
		const imagetidbit = screen.getByTestId('test-image-tidbit');
		const hasImage =
			imagetidbit
				.querySelector('.img-cont .image')
				?.getAttribute('src') ===
			testData.accommodation.asset.thumbnail;
		const hasTbButton = !!imagetidbit.querySelector(
			`.${mediaStyles['tb-button']}`,
		);
		const hasTitle = imagetidbit.textContent?.includes(
			testData.accommodation.title,
		);
		const hasCategory =
			testData.accommodation.subcats &&
			imagetidbit.textContent?.includes(
				testData.accommodation.subcats[0].title,
			);
		const hasRating = !!imagetidbit.querySelector(
			`.${styles.rating}`,
		);

		expect(hasImage).toBeTruthy();
		expect(hasTbButton).toBeTruthy();
		expect(hasTitle).toBeTruthy();
		expect(hasCategory).toBeTruthy();
		expect(hasRating).toBeTruthy();
	});

	it('renders restaurant data', () => {
		render(
			<ImageTidbit
				data={{
					...testData.restaurant,
					hasTripBuilder: true,
				}}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-image-tidbit'
			/>,
		);
		const imagetidbit = screen.getByTestId('test-image-tidbit');
		const hasImage =
			imagetidbit
				.querySelector('.img-cont .image')
				?.getAttribute('src') ===
			testData.restaurant.asset.thumbnail;
		const hasTbButton = !!imagetidbit.querySelector(
			`.${mediaStyles['tb-button']}`,
		);
		const hasTitle = imagetidbit.textContent?.includes(
			testData.restaurant.title,
		);
		const hasCategoryTag =
			testData.restaurant.subcats &&
			imagetidbit.textContent?.includes(
				testData.restaurant.subcats[0].title,
			);
		const hasPriceScale =
			!!imagetidbit.querySelector('.price-scale');
		const hasRating = !!imagetidbit.querySelector(
			`.${styles.rating}`,
		);

		expect(hasImage).toBeTruthy();
		expect(hasTbButton).toBeTruthy();
		expect(hasTitle).toBeTruthy();
		expect(hasCategoryTag).toBeTruthy();
		expect(hasRating).toBeTruthy();
		expect(hasPriceScale).toBeTruthy();
	});

	it('renders event data', () => {
		render(
			<ImageTidbit
				data={{
					...testData.event,
				}}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-image-tidbit'
			/>,
		);
		const imagetidbit = screen.getByTestId('test-image-tidbit');
		const hasImage =
			imagetidbit
				.querySelector('.img-cont .image')
				?.getAttribute('src') ===
			testData.event.asset.thumbnail;
		const hasTitle = imagetidbit.textContent?.includes(
			testData.event.title,
		);
		const hasLocation =
			testData.event.venue &&
			imagetidbit.textContent?.includes(
				testData.event.venue.title,
			);
		const hasCategory =
			!!testData.event.cat &&
			imagetidbit.textContent?.includes(testData.event.cat.title);
		const hasDateSticker =
			!!imagetidbit.querySelector(`.date-sticker`);

		expect(hasImage).toBeTruthy();
		expect(hasDateSticker).toBeTruthy();
		expect(hasTitle).toBeTruthy();
		expect(hasLocation).toBeTruthy();
		expect(hasCategory).toBeTruthy();
	});

	it('renders tour data', () => {
		render(
			<ImageTidbit
				data={{
					...testData.tour,
					hasTripBuilder: true,
				}}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-image-tidbit'
			/>,
		);
		const imagetidbit = screen.getByTestId('test-image-tidbit');
		const hasImage =
			imagetidbit
				.querySelector('.img-cont .image')
				?.getAttribute('src') === testData.tour.asset.thumbnail;
		const hasTbButton = !!imagetidbit.querySelector(
			`.${mediaStyles['tb-button']}`,
		);
		const hasTitle = imagetidbit.textContent?.includes(
			testData.tour.title,
		);
		const hasRegion =
			testData.tour.region &&
			imagetidbit.textContent?.includes(
				testData.tour.region.title,
			);
		const hasTimeRange =
			testData.tour.time_range &&
			imagetidbit.textContent?.includes(testData.tour.time_range);

		expect(hasImage).toBeTruthy();
		expect(hasTbButton).toBeTruthy();
		expect(hasTitle).toBeTruthy();
		expect(hasRegion).toBeTruthy();
		expect(hasTimeRange).toBeTruthy();
	});

	it('renders trail data', () => {
		render(
			<ImageTidbit
				data={{
					...testData.trail,
					hasTripBuilder: true,
				}}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-image-tidbit'
			/>,
		);
		const imagetidbit = screen.getByTestId('test-image-tidbit');
		const hasImage =
			imagetidbit
				.querySelector('.img-cont .image')
				?.getAttribute('src') ===
			testData.trail.asset.thumbnail;
		const hasTbButton = !!imagetidbit.querySelector(
			`.${mediaStyles['tb-button']}`,
		);
		const hasTitle = imagetidbit.textContent?.includes(
			testData.trail.title,
		);
		const hasRegion =
			testData.trail.region &&
			imagetidbit.textContent?.includes(
				testData.trail.region.title,
			);
		const hasDistance =
			testData.trail.distance &&
			imagetidbit.textContent?.includes(testData.trail.distance);

		expect(hasImage).toBeTruthy();
		expect(hasTbButton).toBeTruthy();
		expect(hasTitle).toBeTruthy();
		expect(hasRegion).toBeTruthy();
		expect(hasDistance).toBeTruthy();
	});

	it('renders attraction data', () => {
		render(
			<ImageTidbit
				data={{
					...testData.attraction,
					hasTripBuilder: true,
				}}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-image-tidbit'
			/>,
		);
		const imagetidbit = screen.getByTestId('test-image-tidbit');
		const hasImage =
			imagetidbit
				.querySelector('.img-cont .image')
				?.getAttribute('src') ===
			testData.attraction.asset.thumbnail;
		const hasTbButton = !!imagetidbit.querySelector(
			`.${mediaStyles['tb-button']}`,
		);
		const hasTitle = imagetidbit.textContent?.includes(
			testData.attraction.title,
		);
		const hasRegion =
			testData.attraction.region &&
			imagetidbit.textContent?.includes(
				testData.attraction.region.title,
			);
		const hasRating = !!imagetidbit.querySelector(
			`.${styles.rating}`,
		);

		expect(hasImage).toBeTruthy();
		expect(hasTbButton).toBeTruthy();
		expect(hasTitle).toBeTruthy();
		expect(hasRegion).toBeTruthy();
		expect(hasRating).toBeTruthy();
	});

	it('renders blog data', () => {
		render(
			<ImageTidbit
				data={testData.blog}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-image-tidbit'
			/>,
		);
		const imagetidbit = screen.getByTestId('test-image-tidbit');
		const hasImage =
			imagetidbit
				.querySelector('.img-cont .image')
				?.getAttribute('src') === testData.blog.asset.thumbnail;
		const hasTitle = imagetidbit.textContent?.includes(
			testData.blog.title,
		);
		const hasDescription =
			testData.blog.teaser &&
			imagetidbit.textContent?.includes(testData.blog.teaser);

		expect(hasImage).toBeTruthy();
		expect(hasTitle).toBeTruthy();
		expect(hasDescription).toBeTruthy();
	});

	it('renders offer data', () => {
		render(
			<ImageTidbit
				data={{
					...testData.offer,
					hasTripBuilder: true,
				}}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-image-tidbit'
			/>,
		);
		const imagetidbit = screen.getByTestId('test-image-tidbit');
		const hasImage =
			imagetidbit
				.querySelector('.img-cont .image')
				?.getAttribute('src') ===
			testData.offer.asset.thumbnail;
		const hasTbButton = !!imagetidbit.querySelector(
			`.${mediaStyles['tb-button']}`,
		);
		const hasTitle = imagetidbit.textContent?.includes(
			testData.offer.title,
		);
		const hasLocation =
			testData.offer.listings?.[0] &&
			imagetidbit.textContent?.includes(
				testData.offer.listings[0].title,
			);
		const hasValidDate =
			imagetidbit.textContent?.includes('Feb 13, 2023') &&
			imagetidbit.textContent?.includes('Feb 15, 2023');

		expect(hasImage).toBeTruthy();
		expect(hasTbButton).toBeTruthy();
		expect(hasTitle).toBeTruthy();
		expect(hasLocation).toBeTruthy();
		expect(hasValidDate).toBeTruthy();
	});

	it('renders media gallery data', () => {
		render(
			<ImageTidbit
				data={testData.mediaGallery}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-image-tidbit'
			/>,
		);
		const imagetidbit = screen.getByTestId('test-image-tidbit');
		const hasImage =
			imagetidbit
				.querySelector('.img-cont .image')
				?.getAttribute('src') ===
			testData.mediaGallery.asset.thumbnail;
		const hasTitle = imagetidbit.textContent?.includes(
			testData.mediaGallery.title,
		);
		const hasAlbumCount =
			testData.mediaGallery.albumCount &&
			imagetidbit.textContent?.includes(
				testData.mediaGallery.albumCount.toString(),
			);
		const hasDescription =
			testData.mediaGallery.description &&
			imagetidbit.textContent?.includes(
				testData.mediaGallery.description,
			);

		expect(hasImage).toBeTruthy();
		expect(hasAlbumCount).toBeTruthy();
		expect(hasTitle).toBeTruthy();
		expect(hasDescription).toBeTruthy();
	});

	it('renders an h3 tag', () => {
		render(
			<ImageTidbit
				data={testData.restaurant}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-image-tidbit'
				heading={3}
			/>,
		);
		const card = screen.getByTestId('test-image-tidbit');
		const titleIsH3 =
			card.querySelector(`.${styles.title}`)?.tagName === 'H3';

		expect(titleIsH3).toBeTruthy();
	});

	it('renders links', () => {
		render(
			<ImageTidbit
				data={testData.restaurant}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-image-tidbit'
			/>,
		);
		const imagetidbit = screen.getByTestId('test-image-tidbit');
		const hasLinks = Array.from(
			imagetidbit.querySelectorAll(
				`${styles.title} a, .img-cont a`,
			),
		).every(
			(a) =>
				a.getAttribute('href') ===
				testData.restaurant.link?.url,
		);

		expect(hasLinks).toBeTruthy();
	});

	it('toggles the Tripbuilder button', async () => {
		const user = userEvent.setup();

		render(
			<ImageTidbit
				data={{
					...testData.restaurant,
					hasTripBuilder: true,
				}}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-image-tidbit'
			/>,
		);
		const imagetidbit = screen.getByTestId('test-image-tidbit');
		const tbButton = imagetidbit.querySelector(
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
			<ImageTidbit
				data={{
					...testData.restaurant,
				}}
				listingsCategoryMap={testData.listingsCategoryMap}
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});

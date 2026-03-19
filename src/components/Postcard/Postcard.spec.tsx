/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import userEvent from '@testing-library/user-event';
import Postcard from './Postcard';
import * as testData from '../../utils/test-data';
import { createArgs } from './Postcard.stories';
import styles from './Postcard.module.css';
import mediaStyles from '../SlideMedia/SlideMedia.module.css';

expect.extend(toHaveNoViolations);

jest.mock('use-resize-observer', () => ({
	__esModule: true,
	default: jest.fn(() => jest.fn()),
}));

describe('Postcard', () => {
	it('renders lodging data', () => {
		render(
			<Postcard
				{...createArgs(testData.lodging)}
				hasTripBuilder
				data-testid='test-postcard'
			/>,
		);
		const postcard = screen.getByTestId('test-postcard');
		const hasImage =
			postcard
				.querySelector('.img-cont .image')
				?.getAttribute('src') ===
			testData.lodging.asset.thumbnail;
		const hasTbButton = !!postcard.querySelector(
			`.${mediaStyles['tb-button']}`,
		);
		const hasTitle = postcard.textContent?.includes(
			testData.lodging.title,
		);
		const hasRegionTag = postcard.textContent?.includes(
			/* eslint-disable-next-line @typescript-eslint/no-non-null-assertion */
			testData.lodging.region!.title,
		);
		const hasCategory = postcard.textContent?.includes(
			/* eslint-disable-next-line @typescript-eslint/no-non-null-assertion */
			testData.lodging.subcats![0].title,
		);
		const hasRating = !!postcard.querySelector(`.${styles.rating}`);

		expect(hasImage).toBeTruthy();
		expect(hasTbButton).toBeTruthy();
		expect(hasTitle).toBeTruthy();
		expect(hasRegionTag).toBeTruthy();
		expect(hasCategory).toBeTruthy();
		expect(hasRating).toBeTruthy();
	});

	it('renders restaurant data', () => {
		render(
			<Postcard
				{...createArgs(testData.restaurant)}
				hasTripBuilder
				data-testid='test-postcard'
			/>,
		);
		const postcard = screen.getByTestId('test-postcard');
		const hasImage =
			postcard
				.querySelector('.img-cont .image')
				?.getAttribute('src') ===
			testData.restaurant.asset.thumbnail;
		const hasTbButton = !!postcard.querySelector(
			`.${mediaStyles['tb-button']}`,
		);
		const hasTitle = postcard.textContent?.includes(
			testData.restaurant.title,
		);
		const hasRegion = postcard.textContent?.includes(
			testData?.restaurant.region?.title || '',
		);
		const hasRating = !!postcard.querySelector(`.${styles.rating}`);
		const hasPriceScale = !!postcard.querySelector('.price-scale');

		expect(hasImage).toBeTruthy();
		expect(hasTbButton).toBeTruthy();
		expect(hasTitle).toBeTruthy();
		expect(hasRegion).toBeTruthy();
		expect(hasRating).toBeTruthy();
		expect(hasPriceScale).toBeTruthy();
	});

	it('renders event data', () => {
		render(
			<Postcard
				{...createArgs(testData.event)}
				hasTripBuilder
				data-testid='test-postcard'
			/>,
		);
		const postcard = screen.getByTestId('test-postcard');
		const hasImage =
			postcard
				.querySelector('.img-cont .image')
				?.getAttribute('src') ===
			testData.event.asset.thumbnail;
		const hasTbButton = !!postcard.querySelector(
			`.${mediaStyles['tb-button']}`,
		);
		const hasTitle = postcard.textContent?.includes(
			testData.event.title,
		);
		const hasVenue =
			testData.event?.venue &&
			postcard.textContent?.includes(testData.event?.venue.title);
		const hasCat =
			testData.event?.cat &&
			postcard.textContent?.includes(testData.event?.cat.title);
		const hasDateBlock = !!postcard.querySelector('.date-sticker');

		expect(hasImage).toBeTruthy();
		expect(hasTbButton).toBeTruthy();
		expect(hasTitle).toBeTruthy();
		expect(hasVenue).toBeTruthy();
		expect(hasCat).toBeTruthy();
		expect(hasDateBlock).toBeTruthy();
	});

	it('renders tour data', () => {
		render(
			<Postcard
				{...createArgs(testData.tour)}
				hasTripBuilder
				data-testid='test-postcard'
			/>,
		);
		const postcard = screen.getByTestId('test-postcard');
		const hasImage =
			postcard
				.querySelector('.img-cont .image')
				?.getAttribute('src') === testData.tour.asset.thumbnail;
		const hasTbButton = !!postcard.querySelector(
			`.${mediaStyles['tb-button']}`,
		);
		const hasTitle = postcard.textContent?.includes(
			testData.tour.title,
		);
		const hasCategories =
			testData.tour.subcats &&
			postcard.textContent?.includes(
				testData.tour.subcats[0].title,
			);
		const hasRegion =
			testData.tour.region &&
			postcard.textContent?.includes(testData.tour.region.title);
		const hasTimeRange =
			testData.tour.time_range &&
			postcard.textContent?.includes(testData.tour.time_range);

		expect(hasImage).toBeTruthy();
		expect(hasTbButton).toBeTruthy();
		expect(hasTitle).toBeTruthy();
		expect(hasCategories).toBeTruthy();
		expect(hasRegion).toBeTruthy();
		expect(hasTimeRange).toBeTruthy();
	});

	it('renders trail data', () => {
		render(
			<Postcard
				{...createArgs(testData.trail)}
				hasTripBuilder
				data-testid='test-postcard'
			/>,
		);
		const postcard = screen.getByTestId('test-postcard');
		const hasImage =
			postcard
				.querySelector('.img-cont .image')
				?.getAttribute('src') ===
			testData.trail.asset.thumbnail;
		const hasTitle = postcard.textContent?.includes(
			testData.trail.title,
		);
		const hasRegion =
			testData.trail.region &&
			postcard.textContent?.includes(testData.trail.region.title);
		const hasDistance =
			testData.trail.distance &&
			postcard.textContent?.includes(testData.trail.distance);
		const hasDifficulty =
			testData.trail.difficulty &&
			postcard.textContent
				?.toLowerCase()
				.includes(testData.trail.difficulty);

		expect(hasImage).toBeTruthy();
		expect(hasTitle).toBeTruthy();
		expect(hasRegion).toBeTruthy();
		expect(hasDistance).toBeTruthy();
		expect(hasDifficulty).toBeTruthy();
	});

	it('renders attraction data', () => {
		render(
			<Postcard
				{...createArgs(testData.attraction)}
				hasTripBuilder
				data-testid='test-postcard'
			/>,
		);
		const postcard = screen.getByTestId('test-postcard');
		const hasImage =
			postcard
				.querySelector('.img-cont .image')
				?.getAttribute('src') ===
			testData.attraction.asset.thumbnail;
		const hasTitle = postcard.textContent?.includes(
			testData.attraction.title,
		);
		const hasRegion =
			testData.attraction.region &&
			postcard.textContent?.includes(
				testData.attraction.region.title,
			);
		const hasCategories =
			testData.attraction?.subcats?.[0].title &&
			postcard.textContent?.includes(
				testData.attraction.subcats[0].title,
			);
		const hasRating = !!postcard.querySelector(`.${styles.rating}`);

		expect(hasImage).toBeTruthy();
		expect(hasTitle).toBeTruthy();
		expect(hasRegion).toBeTruthy();
		expect(hasCategories).toBeTruthy();
		expect(hasRating).toBeTruthy();
	});

	it('renders blog data', () => {
		render(
			<Postcard
				{...createArgs(testData.blog)}
				data-testid='test-postcard'
			/>,
		);
		const postcard = screen.getByTestId('test-postcard');
		const hasImage =
			postcard
				.querySelector('.img-cont .image')
				?.getAttribute('src') === testData.blog.asset.thumbnail;
		const hasTitle = postcard.textContent?.includes(
			testData.blog.title,
		);
		const hasCategory =
			testData.blog.cats &&
			postcard.textContent?.includes(testData.blog.cats[0].title);
		const hasTeaser =
			testData.blog.teaser &&
			postcard.textContent?.includes(testData.blog.teaser);

		expect(hasImage).toBeTruthy();
		expect(hasTitle).toBeTruthy();
		expect(hasCategory).toBeTruthy();
		expect(hasTeaser).toBeTruthy();
	});

	it('renders offer data', () => {
		render(
			<Postcard
				{...createArgs(testData.offer)}
				hasTripBuilder
				data-testid='test-postcard'
			/>,
		);
		const postcard = screen.getByTestId('test-postcard');
		const hasImage =
			postcard
				.querySelector('.img-cont .image')
				?.getAttribute('src') ===
			testData.offer.asset.thumbnail;
		const hasTbButton = !!postcard.querySelector(
			`.${mediaStyles['tb-button']}`,
		);
		const hasTitle = postcard.textContent?.includes(
			testData.offer.title,
		);
		const hasLocation =
			testData.offer.listings &&
			testData.offer.listings.every((listing) =>
				postcard.textContent?.includes(listing.title),
			);
		const hasValidDate =
			postcard.textContent?.includes('Feb 13, 2023') &&
			postcard.textContent?.includes('Feb 15, 2023');

		expect(hasImage).toBeTruthy();
		expect(hasTbButton).toBeTruthy();
		expect(hasTitle).toBeTruthy();
		expect(hasLocation).toBeTruthy();
		expect(hasValidDate).toBeTruthy();
	});

	it('renders media gallery data', () => {
		render(
			<Postcard
				{...createArgs(testData.mediaGallery)}
				data-testid='test-postcard'
			/>,
		);
		const postcard = screen.getByTestId('test-postcard');
		const hasImage =
			postcard
				.querySelector('.img-cont .image')
				?.getAttribute('src') ===
			testData.mediaGallery.asset.thumbnail;
		const hasTitle = postcard.textContent?.includes(
			testData.mediaGallery.title,
		);
		const hasDescription =
			testData.mediaGallery.description &&
			postcard.textContent?.includes(
				testData.mediaGallery.description,
			);
		const hasAlbumCount =
			testData.mediaGallery.albumCount &&
			postcard.textContent?.includes(
				`${testData.mediaGallery.albumCount}`,
			);

		expect(hasImage).toBeTruthy();
		expect(hasTitle).toBeTruthy();
		expect(hasDescription).toBeTruthy();
		expect(hasAlbumCount).toBeTruthy();
	});

	it('renders navItem data', () => {
		render(
			<Postcard
				{...createArgs(testData.navItem)}
				data-testid='test-postcard'
			/>,
		);
		const postcard = screen.getByTestId('test-postcard');
		const hasImage =
			postcard
				.querySelector('.img-cont .image')
				?.getAttribute('src') ===
			testData.navItem.asset.thumbnail;
		const hasTitle = postcard.textContent?.includes(
			testData.navItem.title,
		);

		expect(hasImage).toBeTruthy();
		expect(hasTitle).toBeTruthy();
	});

	it('renders default data', () => {
		render(
			<Postcard
				{...createArgs(testData.slide)}
				data-testid='test-postcard'
			/>,
		);
		const postcard = screen.getByTestId('test-postcard');
		const hasImage =
			postcard
				.querySelector('.img-cont .image')
				?.getAttribute('src') ===
			testData.slide.asset.thumbnail;
		const hasTitle = postcard.textContent?.includes(
			testData.slide.title,
		);
		const hasDescription = testData.slide.description
			? postcard.textContent?.includes(
					testData.slide?.description,
			  )
			: false;
		const hasCredits = testData.slide.credit
			? postcard.textContent?.includes(testData.slide.credit)
			: false;

		expect(hasImage).toBeTruthy();
		expect(hasTitle).toBeTruthy();
		expect(hasDescription).toBeTruthy();
		expect(hasCredits).toBeTruthy();
	});

	it('renders a sponsored postcard', () => {
		render(
			<Postcard
				{...createArgs(testData.slide)}
				sponsored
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
				{...createArgs(testData.restaurant)}
				hasTripBuilder
				data-testid='test-postcard'
				heading={3}
			/>,
		);

		const title = screen.getByText(testData.restaurant.title);
		const titleIsH3 = title?.tagName === 'H3';

		expect(title).toBeInTheDocument();
		expect(titleIsH3).toBeTruthy();
	});

	it('renders links', () => {
		render(
			<Postcard
				{...createArgs(testData.restaurant)}
				hasTripBuilder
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

	it('renders a video button', () => {
		render(
			<Postcard
				{...createArgs(testData.video)}
				data-testid='test-postcard'
			/>,
		);
		const postcard = screen.getByTestId('test-postcard');
		const hasVideoButton = !!postcard.querySelector(
			`.${mediaStyles['play-button']}`,
		);

		expect(hasVideoButton).toBeTruthy();
	});

	it('toggles the Tripbuilder button', async () => {
		const user = userEvent.setup();

		render(
			<Postcard
				{...createArgs(testData.restaurant)}
				hasTripBuilder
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
				{...createArgs(testData.lodging)}
				hasTripBuilder
				data-testid='test-postcard'
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});

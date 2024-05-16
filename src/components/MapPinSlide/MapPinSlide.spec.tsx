/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import MapPinSlide from './MapPinSlide';
import * as testData from '../../utils/test-data';
import styles from './MapPinSlide.module.css';

expect.extend(toHaveNoViolations);

describe('MapPinSlide', () => {
	it('renders hotel data', () => {
		render(
			<MapPinSlide
				data={{
					...testData.accommodation,
				}}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-map-pin'
			/>,
		);
		const mapPin = screen.getByTestId('test-map-pin');
		const hasImage =
			mapPin
				.querySelector('.img-cont .image')
				?.getAttribute('src') ===
			testData.accommodation.asset.thumbnail;
		const hasTitle = mapPin.textContent?.includes(
			testData.accommodation.title,
		);
		const hasCategory = mapPin.textContent?.includes(
			// @ts-expect-error this is test data, we know it won't be undefined
			testData.accommodation.subcats[0].title,
		);
		const hasRating = !!mapPin.querySelector(`.${styles.rating}`);

		expect(hasImage).toBeTruthy();
		expect(hasTitle).toBeTruthy();
		expect(hasCategory).toBeTruthy();
		expect(hasRating).toBeTruthy();
	});

	it('renders bookdirect data', () => {
		render(
			<MapPinSlide
				data={{
					...testData.bookDirect,
				}}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-map-pin'
			/>,
		);
		const mapPin = screen.getByTestId('test-map-pin');
		const hasImage =
			mapPin
				.querySelector('.img-cont .image')
				?.getAttribute('src') ===
			testData.accommodation.asset.thumbnail;
		const hasTitle = mapPin.textContent?.includes(
			testData.accommodation.title,
		);
		const hasCategory = mapPin.textContent?.includes(
			// @ts-expect-error this is test data, we know it won't be undefined
			testData.accommodation.subcats[0].title,
		);
		const hasBooking = !!mapPin.querySelector(
			`.${styles['meta-text-booking']}`,
		);

		expect(hasImage).toBeTruthy();
		expect(hasTitle).toBeTruthy();
		expect(hasCategory).toBeTruthy();
		expect(hasBooking).toBeTruthy();
	});

	it('renders restaurant data', () => {
		render(
			<MapPinSlide
				data={{
					...testData.restaurant,
				}}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-map-pin'
			/>,
		);
		const mapPin = screen.getByTestId('test-map-pin');
		const hasImage =
			mapPin
				.querySelector('.img-cont .image')
				?.getAttribute('src') ===
			testData.restaurant.asset.thumbnail;
		const hasTitle = mapPin.textContent?.includes(
			testData.restaurant.title,
		);
		const hasCategory = mapPin.textContent?.includes(
			// @ts-expect-error this is test data, we know it won't be undefined
			testData.restaurant.subcats[0].title,
		);
		const hasRating = !!mapPin.querySelector(`.${styles.rating}`);

		expect(hasImage).toBeTruthy();
		expect(hasTitle).toBeTruthy();
		expect(hasCategory).toBeTruthy();
		expect(hasRating).toBeTruthy();
	});

	it('renders attraction data', () => {
		render(
			<MapPinSlide
				data={testData.attraction}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-map-pin'
			/>,
		);
		const mapPin = screen.getByTestId('test-map-pin');
		const hasImage =
			mapPin
				.querySelector('.img-cont .image')
				?.getAttribute('src') ===
			testData.attraction.asset.thumbnail;
		const hasTitle = mapPin.textContent?.includes(
			testData.attraction.title,
		);
		const hasRegion =
			testData.attraction.region &&
			mapPin.textContent?.includes(
				testData.attraction.region.title,
			);
		const hasRating = !!mapPin.querySelector(`.${styles.rating}`);

		expect(hasImage).toBeTruthy();
		expect(hasTitle).toBeTruthy();
		expect(hasRegion).toBeTruthy();
		expect(hasRating).toBeTruthy();
	});

	it('renders an h3 tag', () => {
		render(
			<MapPinSlide
				data={testData.restaurant}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-map-pin'
				heading={3}
			/>,
		);
		const mapPin = screen.getByTestId('test-map-pin');
		const titleIsH3 =
			mapPin.querySelector(`.${styles['map-pin-slide-title']}`)
				?.tagName === 'H3';

		expect(titleIsH3).toBeTruthy();
	});

	it('renders links', () => {
		render(
			<MapPinSlide
				data={testData.restaurant}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-map-pin'
			/>,
		);
		const mapPin = screen.getByTestId('test-map-pin');
		const hasLinks = Array.from(
			mapPin.querySelectorAll(
				`${styles['map-pin-slide-title']} a, .img-cont a`,
			),
		).every(
			(a) =>
				a.getAttribute('href') ===
				testData.restaurant.link?.url,
		);

		expect(hasLinks).toBeTruthy();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<MapPinSlide
				data={{ ...testData.accommodation }}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-map-pin'
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});

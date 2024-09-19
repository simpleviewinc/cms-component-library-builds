/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import MapPinSlide from './MapPinSlide';
import listingData, {
	listingsCategoryMapping,
} from '../../utils/test-data/LEO/ListingTestData';
import styles from './MapPinSlide.module.css';

expect.extend(toHaveNoViolations);

describe('MapPinSlide', () => {
	it('renders hotel data', () => {
		render(
			<MapPinSlide
				data={listingData[3]}
				listingsCategoryMap={listingsCategoryMapping}
				data-testid='test-map-pin'
			/>,
		);
		const mapPin = screen.getByTestId('test-map-pin');
		const hasImage =
			listingData[3]?.media?.[0]?.mediaurl &&
			mapPin
				.querySelector('.img-cont .image')
				?.getAttribute('src')
				?.includes(listingData[3].media[0].mediaurl);
		const hasTitle = mapPin.textContent?.includes(
			listingData[3].title,
		);
		const hasCategory =
			listingData[3].primary_category?.subcatname &&
			mapPin.textContent?.includes(
				listingData[3].primary_category?.subcatname,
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
				data={listingData[4]}
				listingsCategoryMap={listingsCategoryMapping}
				data-testid='test-map-pin'
			/>,
		);
		const mapPin = screen.getByTestId('test-map-pin');
		const hasBooking = !!mapPin.querySelector(
			`.${styles['meta-text-booking']}`,
		);

		expect(hasBooking).toBeTruthy();
	});

	it('renders restaurant data', () => {
		render(
			<MapPinSlide
				data={listingData[2]}
				listingsCategoryMap={listingsCategoryMapping}
				data-testid='test-map-pin'
			/>,
		);
		const mapPin = screen.getByTestId('test-map-pin');
		const hasImage =
			listingData[2].media?.[0]?.mediaurl &&
			mapPin
				.querySelector('.img-cont .image')
				?.getAttribute('src')
				?.includes(listingData[2].media[0].mediaurl);
		const hasTitle = mapPin.textContent?.includes(
			listingData[2].title,
		);
		const hasCategory =
			listingData[2].primary_category?.subcatname &&
			mapPin.textContent?.includes(
				listingData[2].primary_category?.subcatname,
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
				data={listingData[0]}
				listingsCategoryMap={listingsCategoryMapping}
				data-testid='test-map-pin'
			/>,
		);
		const mapPin = screen.getByTestId('test-map-pin');
		const hasImage =
			listingData[0].media?.[0]?.mediaurl &&
			mapPin
				.querySelector('.img-cont .image')
				?.getAttribute('src')
				?.includes(listingData[0].media[0].mediaurl);
		const hasTitle = mapPin.textContent?.includes(
			listingData[0].title,
		);
		const hasRegion =
			listingData[0].region &&
			mapPin.textContent?.includes(listingData[0].region);
		const hasRating = !!mapPin.querySelector(`.${styles.rating}`);

		expect(hasImage).toBeTruthy();
		expect(hasTitle).toBeTruthy();
		expect(hasRegion).toBeTruthy();
		expect(hasRating).toBeTruthy();
	});

	it('renders an h3 tag', () => {
		render(
			<MapPinSlide
				data={listingData[0]}
				listingsCategoryMap={listingsCategoryMapping}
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
				data={listingData[0]}
				listingsCategoryMap={listingsCategoryMapping}
				data-testid='test-map-pin'
			/>,
		);
		const mapPin = screen.getByTestId('test-map-pin');
		const hasLinks =
			listingData[0].url &&
			Array.from(
				mapPin.querySelectorAll(
					`${styles['map-pin-slide-title']} a, .img-cont a`,
				),
			).every(
				(a) => a.getAttribute('href') === listingData[0].url,
			);

		expect(hasLinks).toBeTruthy();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<MapPinSlide
				data={listingData[0]}
				listingsCategoryMap={listingsCategoryMapping}
				data-testid='test-map-pin'
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});

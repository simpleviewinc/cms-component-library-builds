/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import MapPinSlide from './MapPinSlide';
import listingData from '../../utils/test-data/LEO/ListingTestData';
import styles from './MapPinSlide.module.css';
import createImageFromLeoMedia from '../../stories/utils/createImageFromLeoMedia';

expect.extend(toHaveNoViolations);

const generateSourcesParams = {
	sizes: [],
	defaultSize: {
		width: 75,
		aspect: 1,
	},
};

describe('MapPinSlide', () => {
	it('renders hotel data', () => {
		render(
			<MapPinSlide
				asset={
					listingData[3]?.media?.[0] &&
					createImageFromLeoMedia(
						listingData[3].media[0],
						generateSourcesParams,
					)
				}
				title={listingData[3].title}
				subtitle={listingData[3].primary_category?.subcatname}
				rating={
					listingData[0].tripadvisor?.taurl &&
					listingData[0].tripadvisor?.rating &&
					listingData[0].tripadvisor?.ratingimage
						? {
								rating: listingData[0].tripadvisor
									?.rating,
								link: listingData[0].tripadvisor?.taurl,
								image: listingData[0].tripadvisor
									?.ratingimage,
						  }
						: undefined
				}
				data-testid='test-map-pin'
			/>,
		);
		const mapPin = screen.getByTestId('test-map-pin');
		const hasImage =
			listingData[3]?.media?.[0]?.mediaurl &&
			decodeURIComponent(
				mapPin
					.querySelector('.img-cont .image')
					?.getAttribute('src') ?? '',
			)?.includes(listingData[3].media[0].mediaurl);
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
				asset={
					listingData[4]?.media?.[0] &&
					createImageFromLeoMedia(
						listingData[4].media[0],
						generateSourcesParams,
					)
				}
				title={listingData[4].title}
				subtitle={listingData[4].primary_category?.subcatname}
				averageRate={String(listingData[4].booking_price_avg)}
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
				asset={
					listingData[2]?.media?.[0] &&
					createImageFromLeoMedia(
						listingData[2].media[0],
						generateSourcesParams,
					)
				}
				title={listingData[2].title}
				subtitle={listingData[2].primary_category?.subcatname}
				rating={
					listingData[0].tripadvisor?.taurl &&
					listingData[0].tripadvisor?.rating &&
					listingData[0].tripadvisor?.ratingimage
						? {
								rating: listingData[0].tripadvisor
									?.rating,
								link: listingData[0].tripadvisor?.taurl,
								image: listingData[0].tripadvisor
									?.ratingimage,
						  }
						: undefined
				}
				data-testid='test-map-pin'
			/>,
		);
		const mapPin = screen.getByTestId('test-map-pin');
		const hasImage =
			listingData[2].media?.[0]?.mediaurl &&
			decodeURIComponent(
				mapPin
					.querySelector('.img-cont .image')
					?.getAttribute('src') ?? '',
			)?.includes(listingData[2].media[0].mediaurl);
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
				asset={
					listingData[0]?.media?.[0] &&
					createImageFromLeoMedia(
						listingData[0].media[0],
						generateSourcesParams,
					)
				}
				title={listingData[0].title}
				subtitle={listingData[0].region}
				rating={
					listingData[0].tripadvisor?.taurl &&
					listingData[0].tripadvisor?.rating &&
					listingData[0].tripadvisor?.ratingimage
						? {
								rating: listingData[0].tripadvisor
									?.rating,
								link: listingData[0].tripadvisor?.taurl,
								image: listingData[0].tripadvisor
									?.ratingimage,
						  }
						: undefined
				}
				data-testid='test-map-pin'
			/>,
		);
		const mapPin = screen.getByTestId('test-map-pin');

		const hasImage =
			listingData[0].media?.[0]?.mediaurl &&
			decodeURIComponent(
				mapPin
					.querySelector('.img-cont .image')
					?.getAttribute('src') ?? '',
			)?.includes(listingData[0].media[0].mediaurl);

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
				asset={
					listingData[0]?.media?.[0] &&
					createImageFromLeoMedia(
						listingData[0].media[0],
						generateSourcesParams,
					)
				}
				title={listingData[0].title}
				subtitle={listingData[0].region}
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
				asset={
					listingData[0]?.media?.[0] &&
					createImageFromLeoMedia(
						listingData[0].media[0],
						generateSourcesParams,
					)
				}
				title={listingData[0].title}
				subtitle={listingData[0].region}
				websiteUrl={listingData[0].url}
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
				asset={
					listingData[0]?.media?.[0] &&
					createImageFromLeoMedia(
						listingData[0].media[0],
						generateSourcesParams,
					)
				}
				title={listingData[0].title}
				subtitle={listingData[0].region}
				data-testid='test-map-pin'
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});

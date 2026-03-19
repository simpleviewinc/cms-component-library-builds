/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import listingData from '../../../utils/test-data/LEO/ListingTestData';
import eventData from '../../../utils/test-data/LEO/EventTestData';
import DateComponent from '../../Date';
import LEOSlideLayout from './LEOSlideLayout';
import {
	createEventArgs,
	createListingArgs,
} from '../LEOSlide.stories';

expect.extend(toHaveNoViolations);

const imageAssets = listingData[0].media || [];

const LEOChildren = (
	<>
		<div
			id='child-1'
			data-testid='test-leo-slide-1'
		>
			Child One
		</div>
		<div
			id='child-2'
			data-testid='test-leo-slide-2'
		>
			Child Two
		</div>
		<div
			id='child-3'
			data-testid='test-leo-slide-3'
		>
			Child Three
		</div>
	</>
);

const leftContent = eventData[0].nextDate && (
	<DateComponent
		variant='stickerVertical'
		sizeVariant='lg'
		date={eventData[0].nextDate}
		data-testid='test-leo-slide-left-content'
	/>
);

const stickerContent = eventData[0].nextDate && (
	<DateComponent
		variant='stickerVertical'
		sizeVariant='lg'
		date={eventData[0].nextDate}
		data-testid='test-leo-slide-sticker-content'
	/>
);

describe('LEO Slide', () => {
	it('should render with children', () => {
		render(
			<LEOSlideLayout
				{...createListingArgs(listingData[0])}
				hasTripBuilder
				heading={3}
				favoritesKey='attraction'
				data-testid='test-slide'
			>
				{LEOChildren}
			</LEOSlideLayout>,
		);

		expect(
			screen.getAllByTestId('test-leo-slide-1')[0],
		).toBeInTheDocument();
		expect(
			screen.getAllByTestId('test-leo-slide-2')[0],
		).toBeInTheDocument();
		expect(
			screen.getAllByTestId('test-leo-slide-3')[0],
		).toBeInTheDocument();
	});

	it('should render with sticker', () => {
		render(
			<LEOSlideLayout
				{...createListingArgs(listingData[0])}
				favoritesKey='attraction'
				hasTripBuilder
				heading={3}
				data-testid='test-slide'
				stickerContent={stickerContent}
			>
				{LEOChildren}
			</LEOSlideLayout>,
		);

		expect(
			screen.getAllByTestId('test-leo-slide-sticker-content')[0],
		).toBeInTheDocument();
	});

	it('should render with content left of image', () => {
		render(
			<LEOSlideLayout
				{...createEventArgs(eventData[0])}
				favoritesKey='event'
				hasTripBuilder
				heading={3}
				data-testid='test-slide'
				contentLeft={leftContent}
			>
				{LEOChildren}
			</LEOSlideLayout>,
		);

		expect(
			screen.getAllByTestId('test-leo-slide-left-content')[0],
		).toBeInTheDocument();
	});

	it('should render with images', () => {
		render(
			<LEOSlideLayout
				{...createListingArgs(listingData[0])}
				favoritesKey='attraction'
				hasTripBuilder
				heading={3}
				data-testid='test-slide'
			>
				{LEOChildren}
			</LEOSlideLayout>,
		);

		const imageElements = screen
			.getByTestId('test-slide')
			.querySelectorAll('.swiper-slide');
		let totalSlides = 0;
		imageElements.forEach((el) => {
			if (!el.classList.contains('swiper-slide-duplicate')) {
				totalSlides += 1;
			}
		});

		const multipleImageAssetsCount = imageAssets.length;

		expect(multipleImageAssetsCount).toEqual(totalSlides);
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<LEOSlideLayout
				{...createListingArgs(listingData[0])}
				favoritesKey='attraction'
				hasTripBuilder
				heading={3}
				data-testid='test-card'
			>
				{LEOChildren}
			</LEOSlideLayout>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});

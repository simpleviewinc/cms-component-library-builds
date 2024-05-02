/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import * as testData from '../../utils/test-data';
import DateComponent from '../Date';
import LEOSlideLayout from './LEOSlideLayout';

expect.extend(toHaveNoViolations);

const imageAssets = [
	{
		sources: [
			{
				imageUrl:
					'https://images.unsplash.com/photo-1707343848723-bd87dea7b118?q=80&w=1920&auto=format&fit=crop',
			},
		],
		defaultSource: {
			imageUrl:
				'https://images.unsplash.com/photo-1707343848723-bd87dea7b118?q=80&w=375&auto=format&fit=crop',
		},
		altText: 'alt text 1',
		id: '1',
	},
	{
		sources: [
			{
				imageUrl:
					'https://images.unsplash.com/photo-1611601184963-9d1de9b79ff3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2970&q=80',
			},
		],
		defaultSource: {
			imageUrl:
				'https://images.unsplash.com/photo-1611601184963-9d1de9b79ff3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2970&q=80',
		},
		altText: 'alt text 2',
		id: '2',
	},
	{
		sources: [
			{
				imageUrl:
					'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2970&q=80',
			},
		],
		defaultSource: {
			imageUrl:
				'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2970&q=80',
		},
		altText: 'alt text 3',
		id: '3',
	},
];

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

const leftContent = testData.event.nextDate && (
	<DateComponent
		variant='stickerVertical'
		sizeVariant='lg'
		date={testData.event.nextDate}
		data-testid='test-leo-slide-left-content'
	/>
);

const stickerContent = testData.event.nextDate && (
	<DateComponent
		variant='stickerVertical'
		sizeVariant='lg'
		date={testData.event.nextDate}
		data-testid='test-leo-slide-sticker-content'
	/>
);

describe('LEO Slide', () => {
	it('should render with children', () => {
		render(
			<LEOSlideLayout
				data={{
					...testData.accommodation,
					hasTripBuilder: true,
					media: imageAssets,
				}}
				listingsCategoryMap={testData.listingsCategoryMap}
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
				data={{
					...testData.accommodation,
					hasTripBuilder: true,
					media: imageAssets,
				}}
				listingsCategoryMap={testData.listingsCategoryMap}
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
				data={{
					...testData.event,
					hasTripBuilder: true,
					media: imageAssets,
				}}
				listingsCategoryMap={testData.listingsCategoryMap}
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
				data={{
					...testData.accommodation,
					hasTripBuilder: true,
					media: imageAssets,
				}}
				listingsCategoryMap={testData.listingsCategoryMap}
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

	it('should apply the size variant prop', () => {
		const variants: ('sm' | 'lg')[] = ['sm', 'lg'];
		render(
			<>
				{variants.map((variant) => (
					<LEOSlideLayout
						key={variant}
						data={{
							...testData.accommodation,
							hasTripBuilder: true,
							media: imageAssets,
						}}
						sizeVariant={variant}
						listingsCategoryMap={
							testData.listingsCategoryMap
						}
						data-testid={variant}
					>
						{LEOChildren}
					</LEOSlideLayout>
				))}
			</>,
		);

		variants.forEach((variant) => {
			const slide = screen.getByTestId(variant);
			expect(slide).toHaveClass(variant);
		});
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<LEOSlideLayout
				data={{
					...testData.accommodation,
					hasTripBuilder: true,
					media: imageAssets,
				}}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-card'
			>
				{LEOChildren}
			</LEOSlideLayout>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});

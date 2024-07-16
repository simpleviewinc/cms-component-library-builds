/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import LEOSlide from './LEOSlide';
import listingData, {
	listingsCategoryMapping,
} from '../../utils/test-data/LEO/ListingTestData';
import { GenerateSourcesProps } from '../../hooks';
import styles from './slide.module.css';

expect.extend(toHaveNoViolations);

const assetFormat: Omit<GenerateSourcesProps, 'asset'> = {
	defaultSize: {
		width: 768,
		aspect: 332 / 230,
	},
	sizes: [
		{
			minScreenWidth: '1024px',
			width: 2160,
			aspect: 332 / 230,
		},
		{
			minScreenWidth: '768px',
			width: 1024,
			aspect: 332 / 230,
		},
	],
	defaultFormat: 'jpg',
	formats: ['avif', 'webp', 'jpg'],
	gravity: { x: 1100, y: 600 },
};

// Shared tests for all LEO Slide Components.
// Specific variant tests handled separately.
describe('LEO Slide', () => {
	it('renders an h3 tag', () => {
		render(
			<LEOSlide
				data={listingData[0]}
				assetFormat={assetFormat}
				listingsCategoryMap={listingsCategoryMapping}
				data-testid='test-slide'
				heading={3}
			/>,
		);
		const slide = screen.getByTestId('test-slide');
		const titleIsH3 =
			slide.querySelector(`.${styles.title}`)?.tagName === 'H3';

		expect(titleIsH3).toBeTruthy();
	});

	it('renders map button', () => {
		const mockSetId = jest.fn();
		render(
			<LEOSlide
				data={listingData[0]}
				assetFormat={assetFormat}
				listingsCategoryMap={listingsCategoryMapping}
				data-testid='test-slide'
				pageLayoutType='map'
				onMapButtonClickHandler={mockSetId}
			/>,
		);
		const slide = screen.getByTestId('test-slide');
		const hasButton = slide.querySelector('.map-button');

		expect(hasButton).toBeTruthy();
	});

	it('should apply the size variant prop', () => {
		const variants: ('sm' | 'lg')[] = ['sm', 'lg'];
		render(
			<>
				{variants.map((variant) => (
					<LEOSlide
						key={variant}
						data={listingData[0]}
						assetFormat={assetFormat}
						hasTripBuilder
						sizeVariant={variant}
						listingsCategoryMap={listingsCategoryMapping}
						heading={3}
						data-testid={variant}
					/>
				))}
			</>,
		);

		variants.forEach((variant) => {
			const slide = screen.getByTestId(variant);
			expect(slide).toHaveClass(variant);
		});
	});

	it('renders links', () => {
		render(
			<LEOSlide
				data={listingData[0]}
				assetFormat={assetFormat}
				listingsCategoryMap={listingsCategoryMapping}
				data-testid='test-slide'
			/>,
		);
		const slide = screen.getByTestId('test-slide');
		const hasLinks = Array.from(
			slide.querySelectorAll(
				`${styles['card-title']} a, .img-cont a`,
			),
		).every(
			(a) =>
				a.getAttribute('href') ===
				listingData[0].url,
		);

		expect(hasLinks).toBeTruthy();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<LEOSlide
				data={listingData[0]}
				assetFormat={assetFormat}
				listingsCategoryMap={listingsCategoryMapping}
				data-testid='test-slide'
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});

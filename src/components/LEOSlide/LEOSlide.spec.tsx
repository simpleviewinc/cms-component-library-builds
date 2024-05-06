/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import LEOSlide from './LEOSlide';
import * as testData from '../../utils/test-data';
import styles from './slide.module.css';

expect.extend(toHaveNoViolations);

describe('LEO Slide', () => {
  it('renders attraction data', () => {
		render(
			<LEOSlide
				data={testData.attraction}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-slide'
			/>,
		);
		const slide = screen.getByTestId('test-slide');
		const hasTitle = slide.textContent?.includes(
			testData.attraction.title,
		);
		const hasRegion =
			testData.attraction.region &&
			slide.textContent?.includes(
				testData.attraction.region.title,
			);
		const hasRating = !!slide.querySelector(`.${styles.rating}`);

		expect(hasTitle).toBeTruthy();
		expect(hasRegion).toBeTruthy();
		expect(hasRating).toBeTruthy();
	});

  it('renders accommodation data', () => {
		render(
			<LEOSlide
				data={{
					...testData.accommodation,
					hasTripBuilder: true,
				}}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-slide'
			/>,
		);
		const slide = screen.getByTestId('test-slide');
    // additional tests here - layout inlcudes some tests
		expect(slide).toBeInTheDocument();
	});

	it('renders restaurant data', () => {
		render(
			<LEOSlide
				data={{
					...testData.restaurant,
					hasTripBuilder: true,
				}}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-slide'
			/>,
		);
		const slide = screen.getByTestId('test-slide');
    // additional tests here - layout inlcudes some tests
		expect(slide).toBeInTheDocument();
	});

	it('renders event data', () => {
		render(
			<LEOSlide
				data={{
					...testData.event,
					hasTripBuilder: true,
				}}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-slide'
			/>,
		);
		const slide = screen.getByTestId('test-slide');
    // additional tests here - layout inlcudes some tests
		expect(slide).toBeInTheDocument();
	});

	it('renders tour data', () => {
		render(
			<LEOSlide
				data={{
					...testData.tour,
					hasTripBuilder: true,
				}}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-slide'
			/>,
		);
    const slide = screen.getByTestId('test-slide');
    // additional tests here - layout inlcudes some tests
		expect(slide).toBeInTheDocument();
	});

	it('renders trail data', () => {
		render(
			<LEOSlide
				data={{
          ...testData.trail,
          hasTripBuilder: true,
        }}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-slide'
			/>,
		);
    const slide = screen.getByTestId('test-slide');
    // additional tests here - layout inlcudes some tests
		expect(slide).toBeInTheDocument();
	});

	it('renders offer data', () => {
		render(
			<LEOSlide
				data={{
					...testData.offer,
					hasTripBuilder: true,
				}}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-slide'
			/>,
		);
    const slide = screen.getByTestId('test-slide');
    // additional tests here - layout inlcudes some tests
		expect(slide).toBeInTheDocument();
	});

	it('renders an h3 tag', () => {
		render(
			<LEOSlide
				data={testData.attraction}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-slide'
				heading={3}
			/>,
		);
		const slide = screen.getByTestId('test-slide');
		const titleIsH3 =
			slide.querySelector(`.${styles.title}`)
				?.tagName === 'H3';

		expect(titleIsH3).toBeTruthy();
	});

	it('renders map button', () => {
    const mockSetId = jest.fn();
		render(
			<LEOSlide
				data={testData.attraction}
				listingsCategoryMap={testData.listingsCategoryMap}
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
						data={{
							...testData.attraction,
							hasTripBuilder: true,
						}}
						sizeVariant={variant}
						listingsCategoryMap={testData.listingsCategoryMap}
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
				data={testData.attraction}
				listingsCategoryMap={testData.listingsCategoryMap}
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
				testData.attraction.link?.url,
		);

		expect(hasLinks).toBeTruthy();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<LEOSlide
				data={{ ...testData.attraction }}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-slide'
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});

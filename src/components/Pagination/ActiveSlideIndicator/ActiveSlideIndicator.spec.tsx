/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import ActiveSlideIndicator from './ActiveSlideIndicator';

expect.extend(toHaveNoViolations);

// This is a test for the Button component
describe('ActiveSlideIndicator', () => {
	// test that checks that the correct number of dots render
	it('should render the correct number of dots', () => {
		// Arrange
		const active = 0;
		const totals = [10, 6, 5, 4, 3, 2, 1, 0];

		// Act and Assert
		totals.forEach((total) => {
			render(
				<ActiveSlideIndicator
					activeSlide={active}
					totalSlides={total}
					data-testid={`slide-indicator-${total}`}
				/>,
			);

			// eslint-disable-next-line testing-library/no-node-access
			const dots = screen
				.getByTestId(`slide-indicator-${total}`)
				.querySelectorAll('span');
			const expectedDotsCount = total >= 5 ? 5 : total;

			expect(dots).toHaveLength(expectedDotsCount);
		});
	});

	// test that checks that the size prop is applied
	it('should apply the size prop', () => {
		// Arrange
		const active = 0;
		const total = 5;
		const sizes = ['small', 'large'];

		// Act and Assert
		sizes.forEach((size) => {
			render(
				<ActiveSlideIndicator
					activeSlide={active}
					totalSlides={total}
					size={size as 'small' | 'large'}
					data-testid={size}
				/>,
			);
		});

		sizes.forEach((size) => {
			const dot = screen.getByTestId(size);
			expect(dot).toHaveClass(size);
		});
	});

	// test that checks that the correct dot is active
	it('should have the correct dot active', () => {
		// Arrange
		const totalSlides = 5;
		const activeSlide = 2;

		// Act
		render(
			<ActiveSlideIndicator
				data-testid='active-dot'
				totalSlides={totalSlides}
				activeSlide={activeSlide}
			/>,
		);

		// Assert
		// eslint-disable-next-line testing-library/no-node-access
		const dots = screen
			.getByTestId('active-dot')
			.querySelectorAll('span');
		expect(dots[activeSlide].classList.contains('active')).toBe(
			true,
		);
	});

	// test that checks that the active slide can't be greater than the total slides
	it('should never set the active dot to the totalSlide if a value greater than the total slides is provided', () => {
		// Arrange
		const totalSlides = 5;
		const activeSlide = 10;

		// Act
		render(
			<ActiveSlideIndicator
				data-testid='excessive-value'
				totalSlides={totalSlides}
				activeSlide={activeSlide}
			/>,
		);

		// Assert
		// eslint-disable-next-line testing-library/no-node-access
		const dots = screen
			.getByTestId('excessive-value')
			.querySelectorAll('span');

		expect(dots[totalSlides - 1].classList.contains('active')).toBe(
			true,
		);
	});

	// test that checks that the active slide can't be less than 0
	it('should set the active dot to 0 if a negative activeSlide value is provided', () => {
		// Arrange
		const totalSlides = 5;
		const activeSlide = -2;

		// Act
		render(
			<ActiveSlideIndicator
				data-testid='negative-value'
				totalSlides={totalSlides}
				activeSlide={activeSlide}
			/>,
		);

		// Assert
		// eslint-disable-next-line testing-library/no-node-access
		const dots = screen
			.getByTestId('negative-value')
			.querySelectorAll('span');
		expect(dots[0].classList.contains('active')).toBe(true);
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<ActiveSlideIndicator
				activeSlide={0}
				totalSlides={5}
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});

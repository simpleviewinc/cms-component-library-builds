/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import ActiveSlideIndicator from './ActiveSlideIndicator';

expect.extend(toHaveNoViolations);

// This is a test for the Button component
describe('ActiveSlideIndicator', () => {
	it('should render the correct number of dots', () => {
		const active = 0;
		const totals = [10, 6, 5, 4, 3, 2, 1, 0];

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
				.querySelectorAll('[data-slide-num]');

			expect(dots).toHaveLength(total);
		});
	});

	it('should apply the size prop', () => {
		const active = 0;
		const total = 5;
		const sizes = ['small', 'medium', 'large'];

		sizes.forEach((size) => {
			render(
				<ActiveSlideIndicator
					activeSlide={active}
					totalSlides={total}
					size={size as 'small' | 'medium' | 'large'}
					data-testid={size}
				/>,
			);
		});

		sizes.forEach((size) => {
			const dot = screen.getByTestId(size);
			expect(dot).toHaveClass(size);
		});
	});

	it('should apply the color prop', () => {
		const active = 0;
		const total = 5;
		const colors = ['light', 'dark'];

		colors.forEach((color) => {
			render(
				<ActiveSlideIndicator
					activeSlide={active}
					totalSlides={total}
					colorVariant={color as 'light' | 'dark' }
					data-testid={color}
				/>,
			);
		});

		colors.forEach((color) => {
			const dot = screen.getByTestId(color);
			expect(dot).toHaveClass(color);
		});
	});

	it('should display a max of 5 dots', () => {
		const active = 2;
		const totals = [10, 6, 5, 4, 3, 2, 1, 0];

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
				.querySelectorAll('.visible');
			const visibleDots = total >= 5 ? 5 : total;
			expect(dots).toHaveLength(visibleDots);
		});
	});

	it('should have the correct dot active', () => {
		const totalSlides = 5;
		const activeSlide = 2;

		render(
			<ActiveSlideIndicator
				data-testid='active-dot'
				totalSlides={totalSlides}
				activeSlide={activeSlide}
			/>,
		);

		// eslint-disable-next-line testing-library/no-node-access
		const dots = screen
			.getByTestId('active-dot')
			.querySelectorAll('[data-slide-num]');
		expect(dots[activeSlide].classList.contains('active')).toBe(
			true,
		);
	});

	it('should never set the active dot to the totalSlide if a value greater than the total slides is provided', () => {
		const totalSlides = 5;
		const activeSlide = 10;

		render(
			<ActiveSlideIndicator
				data-testid='excessive-value'
				totalSlides={totalSlides}
				activeSlide={activeSlide}
			/>,
		);

		// eslint-disable-next-line testing-library/no-node-access
		const dots = screen
			.getByTestId('excessive-value')
			.querySelectorAll('[data-slide-num]');

		expect(dots[totalSlides - 1].classList.contains('active')).toBe(
			true,
		);
	});

	it('should set the active dot to 0 if a negative activeSlide value is provided', () => {
		const totalSlides = 5;
		const activeSlide = -2;

		render(
			<ActiveSlideIndicator
				data-testid='negative-value'
				totalSlides={totalSlides}
				activeSlide={activeSlide}
			/>,
		);

		// eslint-disable-next-line testing-library/no-node-access
		const dots = screen
			.getByTestId('negative-value')
			.querySelectorAll('[data-slide-num]');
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

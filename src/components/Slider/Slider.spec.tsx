import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import Slider from './Slider';

expect.extend(toHaveNoViolations);

describe('Slider', () => {
	it('should render all children', () => {
		const numSlides = 8;

		render(
			<Slider>
				{[...Array(numSlides)].map((_, i) => (
					<div
						data-testid={`slide-${i + 1}`}
						key={Math.random()}
					/>
				))}
			</Slider>,
		);

		for (let i = 1; i <= numSlides; i++) {
			// Some slides are cloned, so we need to use getAllByTestId
			expect(
				screen.getAllByTestId(`slide-${i}`)[0],
			).toBeInTheDocument();
		}
	});

	it('should not show dots if disabled', () => {
		render(
			<Slider>
				{[...Array(8)].map(() => (
					<div key={Math.random()} />
				))}
			</Slider>,
		);

		const buttons = screen.queryAllByRole('button', {
			name: /Jump to slide \d/i,
		});
		expect(buttons).toHaveLength(0);
	});

	it('should show dots if enabled', async () => {
		render(
			<Slider showDots>
				{[...Array(8)].map(() => (
					<div key={Math.random()} />
				))}
			</Slider>,
		);

		expect(
			screen.getAllByRole('button', {
				name: /Jump to slide \d/i,
			}),
		).toHaveLength(8);
	});

	it('should render thumbnails', () => {
		const numSlides = 8;

		const thumbnails = [...Array(numSlides)].map((_, i) => (
			<div
				data-testid={`thumbnail-slide-${i}`}
				key={Math.random()}
			/>
		));

		render(
			<Slider thumbnails={thumbnails}>
				{[...Array(numSlides)].map(() => (
					<div key={Math.random()} />
				))}
			</Slider>,
		);

		for (let i = 0; i < numSlides; i++) {
			// Some slides are cloned, so we need to use getAllByTestId
			expect(
				screen.getAllByTestId(`thumbnail-slide-${i}`)[0],
			).toBeInTheDocument();
		}
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<Slider>
				{[...Array(8)].map(() => (
					<div key={Math.random()} />
				))}
			</Slider>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});

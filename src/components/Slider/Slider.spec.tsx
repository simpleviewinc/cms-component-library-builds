import React from 'react';
import { render, screen } from '@testing-library/react';

import Slider from './Slider';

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
		const { container } = render(
			<Slider>
				{[...Array(8)].map(() => (
					<div key={Math.random()} />
				))}
			</Slider>,
		);

		/* NOTE: The dots are not rendered in Jest DOM, but they are in the browser, I am not sure why. */
		/* eslint-disable-next-line testing-library/no-container,testing-library/no-node-access */
		const dots = container.querySelectorAll('.swiper-pagination');
		expect(dots.length).toBe(0);
	});

	it('should show dots if enabled', async () => {
		const { container } = render(
			<Slider showDots>
				{[...Array(8)].map(() => (
					<div key={Math.random()} />
				))}
			</Slider>,
		);

		/* NOTE: The dots are not rendered in Jest DOM, but they are in the browser, I am not sure why. */
		/* eslint-disable-next-line testing-library/no-container,testing-library/no-node-access */
		const dots = container.querySelectorAll('.swiper-pagination');
		expect(dots.length).toBe(1);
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
});

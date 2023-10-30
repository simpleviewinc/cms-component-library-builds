/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import {
	accommodation,
	restaurant,
	attraction,
} from '../../utils/test-data';
import LightboxSlider from './LightboxSlider';

expect.extend(toHaveNoViolations);

jest.mock('swiper/react', () => ({
	Swiper: jest.fn(({ children }) => <div>{children}</div>),
	SwiperSlide: jest.fn(({ children }) => <div>{children}</div>),
}));

const itemArray = [accommodation, restaurant, attraction];
const mappedLightboxSliderItems = itemArray.map((item) => ({
	_id: item._id,
	source: item.asset.videourl || item.asset.thumbnail,
	type: item.asset.type,
	defaultImage: item.asset.thumbnail,
	caption: item.title,
}));
const numberOfSlides = mappedLightboxSliderItems.length;

describe('LightboxSlider', () => {
	it('should render all children', () => {
		render(
			<LightboxSlider
				items={mappedLightboxSliderItems}
				isOpen
			/>,
		);
		// using caption to count
		const expectedContents = mappedLightboxSliderItems.map(
			(item) => item.caption,
		);
		const renderedContents = screen.getAllByText((text) =>
			expectedContents.includes(text),
		);

		expect(renderedContents.length).toBe(expectedContents.length);
	});

	it('should not show dots if disabled', () => {
		render(
			<LightboxSlider
				items={mappedLightboxSliderItems}
				isOpen
			/>,
		);

		const buttons = screen.queryAllByRole('button', {
			name: /Jump to slide \d/i,
		});
		expect(buttons).toHaveLength(0);
	});

	it('should show dots if enabled', async () => {
		render(
			<LightboxSlider
				isOpen
				items={mappedLightboxSliderItems}
				showDots
			/>,
		);

		expect(
			screen.getAllByRole('button', {
				name: /Jump to slide \d/i,
			}),
		).toHaveLength(numberOfSlides);
	});

	it('should render thumbnails', () => {
		const thumbnails = itemArray.map((item, i) => (
			<div
				data-testid={`slide-${i + 1}`}
				key={Math.random()}
			/>
		));

		render(
			<LightboxSlider
				isOpen
				items={mappedLightboxSliderItems}
				thumbnails={thumbnails}
			/>,
		);

		expect(screen.getByTestId('thumbnail'));
	});

	it('should not render thumbnails if none provided', () => {
		render(
			<LightboxSlider
				items={mappedLightboxSliderItems}
				isOpen
			/>,
		);

		expect(screen.queryByTestId('thumbnail')).toBeNull();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<LightboxSlider
				items={mappedLightboxSliderItems}
				isOpen
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});

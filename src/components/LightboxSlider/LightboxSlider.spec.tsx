/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { lodging, restaurant, attraction } from '../../utils/test-data';
import LightboxSlider from './LightboxSlider';
import { getAssetUrl } from '../../utils/utils';

expect.extend(toHaveNoViolations);

jest.mock('swiper/react', () => ({
	Swiper: jest.fn(({ children }) => <div>{children}</div>),
	SwiperSlide: jest.fn(({ children }) => <div>{children}</div>),
}));

const itemArray = [lodging, restaurant, attraction];
const mappedLightboxSliderItems = itemArray.map((item) => ({
	_id: item._id,
	source: getAssetUrl({ asset: item.asset, isVideo: true }),
	type: item.asset.type,
	defaultImage: getAssetUrl({ asset: item.asset }),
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
				name: /Slide \d of \d/i,
			}),
		).toHaveLength(numberOfSlides);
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

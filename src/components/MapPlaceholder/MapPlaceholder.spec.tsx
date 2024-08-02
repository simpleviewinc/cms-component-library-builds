/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import userEvent from '@testing-library/user-event';
import MapPlaceholder from './MapPlaceholder';

expect.extend(toHaveNoViolations);

const image = {
	id: 'map-placeholder',
	altText: 'Map Placeholder',
	defaultSource: {
		imageUrl:
			'https://images.unsplash.com/photo-1478860409698-8707f313ee8b?q=80&h=980&auto=format&fit=crop',
		width: 626,
		height: 980,
	},
};

describe('MapPlaceholder', () => {
	it('should display the placeholder image', () => {
		render(
			<MapPlaceholder
				buttonText='show content'
				placeholderImage={image}
			>
				<p>hidden</p>
			</MapPlaceholder>,
		);

		expect(screen.getByAltText(image.altText)).toBeInTheDocument();
	});

	it('should reveal the content when the button is clicked', async () => {
		const user = userEvent.setup();
		render(
			<MapPlaceholder
				buttonText='show content'
				placeholderImage={image}
			>
				<p>hidden</p>
			</MapPlaceholder>,
		);

		expect(screen.queryByText('hidden')).not.toBeInTheDocument();

		const button = screen.getByText('show content');
		await user.click(button);

		expect(screen.getByText('hidden')).toBeInTheDocument();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<MapPlaceholder
				buttonText='show content'
				placeholderImage={image}
			>
				<p>hidden</p>
			</MapPlaceholder>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});

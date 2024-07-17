/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import userEvent from '@testing-library/user-event';
import FavoriteButton from './FavoriteButton';

expect.extend(toHaveNoViolations);

const mockFavoritesData = {
	type: 'listing',
	id: '1',
};

describe('FavoriteButton', () => {
	it('should handle the onClick prop natively', async () => {
		const label = 'my-test-label';
		const user = userEvent.setup();
		const onClick = jest.fn();

		render(
			<FavoriteButton
				favoritesData={mockFavoritesData}
				onClick={onClick}
				aria-label={label}
			/>,
		);

		const button = screen.getByLabelText(label);
		await user.click(button);

		expect(onClick).toHaveBeenCalledTimes(1);
	});

	it('should apply the aria-label prop', () => {
		const label = 'my-test-label';

		render(
			<FavoriteButton
				favoritesData={mockFavoritesData}
				aria-label={label}
			/>,
		);

		const button = screen.getByLabelText(label);
		expect(button).toBeInTheDocument();
	});

	it('applies the "light" style', () => {
		render(
			<FavoriteButton
				favoritesData={mockFavoritesData}
				buttonStyle='light'
				data-testid='test-button'
			/>,
		);
		const button = screen.getByTestId('test-button');

		expect(button.classList.contains('light')).toBeTruthy();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<FavoriteButton favoritesData={mockFavoritesData} />,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});

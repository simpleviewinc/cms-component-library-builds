/* eslint-disable testing-library/no-node-access */
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';
import { IconName } from '@fortawesome/fontawesome-svg-core';
import IconButton from './IconButton';

// Arrange
const icon: IconName = 'gamepad-modern';
const label = 'Gamer guuuuuuuuuurl';

describe('Icon Button', () => {
	it('should render a medium button', () => {
		// Act
		render(
			<IconButton
				iconName={icon}
				label={label}
				data-testid='test-icon-button'
			/>,
		);

		// Assert
		const testButton = screen.getByTestId('test-icon-button');
		const hasIcon = !!testButton.querySelector(`svg.fa-${icon}`);
		const isMediumSize =
			testButton.classList.contains('btn-medium');
		expect(hasIcon && isMediumSize).toBeTruthy();
	});

	it('should render a large button', () => {
		// Act
		render(
			<IconButton
				iconName={icon}
				label={label}
				size='large'
				data-testid='test-icon-button'
			/>,
		);

		// Assert
		const testButton = screen.getByTestId('test-icon-button');
		expect(
			!!testButton.classList.contains('btn-large'),
		).toBeTruthy();
	});

	it('should render a smoll button', () => {
		// Act
		render(
			<IconButton
				iconName={icon}
				label={label}
				size='small'
				data-testid='test-icon-button'
			/>,
		);

		// Assert
		const testButton = screen.getByTestId('test-icon-button');
		expect(
			!!testButton.classList.contains('btn-small'),
		).toBeTruthy();
	});

	it('should apply the onClick prop', async () => {
		// Arrange
		const onClick = jest.fn();
		const user = userEvent.setup();

		// Act
		render(
			<IconButton
				iconName={icon}
				label={label}
				data-testid='test-icon-button'
				onClick={onClick}
			/>,
		);

		const testButton = screen.getByTestId('test-icon-button');

		await user.click(testButton);

		// Assert
		expect(onClick).toHaveBeenCalled();
	});
});

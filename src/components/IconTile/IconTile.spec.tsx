/* eslint-disable testing-library/no-node-access */
import { render, screen } from '@testing-library/react';
import React from 'react';
import { IconName } from '@fortawesome/fontawesome-svg-core';
import { LinkAsset } from '../Link';
import IconTile from './IconTile';

// Arrange
const iconName: IconName = 'gamepad-modern';
const label = 'Gamer';
const title = 'Hello World';
const link = {
	url: '/',
} as LinkAsset;

describe('Icon Tile', () => {
	it('should render the icon and title', () => {
		render(
			<IconTile
				iconName={iconName}
				label={label}
				title={title}
				link={link}
			/>,
		);

		// Assert
		const icon = screen.getByLabelText(label);
		expect(icon).toBeInTheDocument();

		const titleElement = screen.getByText(title);
		expect(titleElement).toBeInTheDocument();
	});

	it('should render a link with the correct href', () => {
		render(
			<IconTile
				iconName={iconName}
				label={label}
				title={title}
				link={link}
			/>,
		);

		// Assert
		const linkElement = screen.getByRole('link');
		expect(linkElement).toHaveAttribute('href', link.url);
	});
});

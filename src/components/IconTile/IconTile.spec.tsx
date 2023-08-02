/* eslint-disable testing-library/no-node-access */
import { render, screen } from '@testing-library/react';
import React from 'react';
import * as testData from '../../utils/test-data';
import IconTile from './IconTile';

describe('Icon Tile', () => {
	it('should render the icon and title', () => {
		render(
			<IconTile
				data={testData.navItem}
				data-testid='test-icontile'
			/>,
		);

		// Assert
		const icontile = screen.getByTestId('test-icontile');
		const icon = icontile.querySelector(
			`[data-icon='${testData.navItem.icon}']`,
		);
		expect(icon).toBeInTheDocument();

		const titleElement = screen.getByText(testData.navItem.title);
		expect(titleElement).toBeInTheDocument();
	});

	it('should render a link with the correct href', () => {
		render(<IconTile data={testData.navItem} />);

		// Assert
		const linkElement = screen.getByRole('link');
		expect(linkElement).toHaveAttribute(
			'href',
			testData.navItem.link?.url,
		);
	});
});

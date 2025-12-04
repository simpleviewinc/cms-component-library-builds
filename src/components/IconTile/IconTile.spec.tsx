/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import * as testData from '../../utils/test-data';
import IconTile from './IconTile';

expect.extend(toHaveNoViolations);

describe('Icon Tile', () => {
	it.only('should render the icon and title', () => {
		render(
			<IconTile
				data={testData.navItem}
				data-testid='test-icontile'
			/>,
		);

		// Assert
		const icontile = screen.getByTestId('test-icontile');
		const icon = icontile.querySelector(
			`[data-icon='${testData.navItem.icon.iconName}']`,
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

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<IconTile data={testData.navItem} />,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});

/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { navItem } from '../../utils/test-data';
import IconTile from './IconTile';

expect.extend(toHaveNoViolations);

const slideProps = {
	title: navItem.title,
	link: navItem.link,
	icon: navItem.icon,
};

describe('Icon Tile', () => {
	it('should render the icon and title', () => {
		render(
			<IconTile
				{...slideProps}
				data-testid='test-icontile'
			/>,
		);

		// Assert
		const icontile = screen.getByTestId('test-icontile');
		const icon = icontile.querySelector(
			`[data-icon='${navItem.icon.iconName}']`,
		);
		expect(icon).toBeInTheDocument();

		const titleElement = screen.getByText(navItem.title);
		expect(titleElement).toBeInTheDocument();
	});

	it('should render a link with the correct href', () => {
		render(<IconTile {...slideProps} />);

		// Assert
		const linkElement = screen.getByRole('link');
		expect(linkElement).toHaveAttribute('href', navItem.link?.url);
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(<IconTile {...slideProps} />);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});

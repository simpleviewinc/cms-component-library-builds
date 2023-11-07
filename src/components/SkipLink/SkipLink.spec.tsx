/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import SkipLink from './SkipLink';

expect.extend(toHaveNoViolations);

// Arrange
const text = 'Skip to main content';
const url = '#main-content';

describe('Skip Link', () => {
	it('should render the skip link text', () => {
		render(
			<SkipLink
				anchor={url}
				text={text}
			/>,
		);

		// Assert
		const skipLinkText = screen.getByText(text);
		expect(skipLinkText).toBeInTheDocument();
	});

	it('should render a link with the correct href', () => {
		render(
			<SkipLink
				anchor={url}
				text={text}
			/>,
		);

		// Assert
		const linkElement = screen.getByRole('link');
		expect(linkElement).toHaveAttribute('href', `/${url}`);
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<SkipLink
				anchor={url}
				text={text}
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});

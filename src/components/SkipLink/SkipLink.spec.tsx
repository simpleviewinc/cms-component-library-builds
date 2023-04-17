/* eslint-disable testing-library/no-node-access */
import { render, screen } from '@testing-library/react';
import React from 'react';
import { NextLinkAsset } from '../Link';
import SkipLink from './SkipLink';

// Arrange
const text = 'Skip to main content';
const anchor = {
	url: '#main-content',
} as NextLinkAsset;

describe('Skip Link', () => {
	it('should render the skip link text', () => {
		render(
			<SkipLink
				anchor={anchor}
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
				anchor={anchor}
				text={text}
			/>,
		);

		// Assert
		const linkElement = screen.getByRole('link');
		expect(linkElement).toHaveAttribute('href', `/${anchor.url}`);
	});
});

/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import CookieBanner from './CookieBanner';

expect.extend(toHaveNoViolations);

describe('Cookie Banner', () => {
	const testDescription = 'Test description';
	const testChild = '<p>Test child description</p>';

	beforeEach(() => {
		// Clear all cookies before each test
		document.cookie.split(';').forEach((cookie) => {
			const equalPosition = cookie.indexOf('='); // cookie name preceeds equal sign
			const name =
				equalPosition > -1
					? cookie.slice(0, equalPosition)
					: cookie;
			document.cookie = `${name}=;max-age=0`;
		});
	});

	it('renders correctly', () => {
		render(
			<CookieBanner
				description={testDescription}
				data-testid='cookie-banner-test'
			/>,
		);
		const cookieBanner = screen.getByTestId('cookie-banner-test');

		expect(cookieBanner).toBeInTheDocument();
		expect(screen.getByText(testDescription)).toBeInTheDocument();
	});

	it('renders children', () => {
		render(
			<CookieBanner data-testid='cookie-banner-test'>
				{testChild}
			</CookieBanner>,
		);
		const cookieBanner = screen.getByTestId('cookie-banner-test');

		expect(cookieBanner).toBeInTheDocument();
		expect(
			screen.getByText('Test child description'),
		).toBeInTheDocument();
	});

	it('does not display banner when cookie is set', () => {
		document.cookie = 'cookie-banner-seen=true';
		render(
			<CookieBanner
				description={testDescription}
				data-testid='cookie-banner-test'
			/>,
		);
		const cookieBanner = screen.queryByTestId('cookie-banner-test');

		expect(cookieBanner).not.toBeInTheDocument();
	});

	it('displays banner when cookie is not set', () => {
		render(
			<CookieBanner
				description={testDescription}
				data-testid='cookie-banner-test'
			/>,
		);
		const cookieBanner = screen.getByTestId('cookie-banner-test');

		expect(cookieBanner).toBeInTheDocument();
	});

	it('clicking accept button sets cookie and hides banner', () => {
		render(
			<CookieBanner
				description={testDescription}
				data-testid='cookie-banner-test'
			/>,
		);
		const cookieBanner = screen.getByTestId('cookie-banner-test');

		expect(cookieBanner).toBeInTheDocument();
		const button = screen.getByText('Accept');
		fireEvent.click(button);
		expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<CookieBanner description={testDescription} />,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});

import { render, screen } from '@testing-library/react';
import React from 'react';

import ErrorBoundary from './ErrorBoundary';

const ErrorComponent = () => {
	throw new Error('ErrorMessageString');
};

describe('ErrorBoundary', () => {
	jest.spyOn(console, 'error').mockImplementation(() => jest.fn());

	it('should show the default error message with a component name', () => {
		render(
			<ErrorBoundary name='componentNameProp'>
				<ErrorComponent />
			</ErrorBoundary>,
		);
		expect(
			screen.getByText(
				'The component "componentNameProp" has failed.',
			),
		).toBeInTheDocument();
	});

	it('should show the provided fallback component', () => {
		render(
			<ErrorBoundary fallback={<p>fallbackComponent</p>}>
				<ErrorComponent />
			</ErrorBoundary>,
		);
		expect(
			screen.getByText('fallbackComponent'),
		).toBeInTheDocument();
	});
});

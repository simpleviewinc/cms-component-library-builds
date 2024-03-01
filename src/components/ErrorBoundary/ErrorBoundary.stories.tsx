import { Meta, StoryFn } from '@storybook/react';
import React from 'react';

import ErrorBoundary from './ErrorBoundary';
import ErrorTestComponent from './ErrorTestComponent';

export default {
	title: 'Utilities/Error Boundary',
	component: ErrorBoundary,
} as Meta<typeof ErrorBoundary>;

export const Standard: StoryFn<typeof ErrorBoundary> = () => {
	return (
		<>
			<p style={{ marginBottom: '0.5rem' }}>
				This text should still be visible if an error is thrown.
			</p>
			<ErrorBoundary name='My cool component'>
				<ErrorTestComponent />
			</ErrorBoundary>
		</>
	);
};

export const WithFallback: StoryFn<typeof ErrorBoundary> = () => {
	return (
		<>
			<p style={{ marginBottom: '0.5rem' }}>
				This text should still be visible if an error is thrown.
			</p>
			<ErrorBoundary fallback={<p>I am a fallback</p>}>
				<ErrorTestComponent />
			</ErrorBoundary>
		</>
	);
};

import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';

import ErrorBoundary from './ErrorBoundary';
import ErrorTestComponent from '../../lib/ErrorTestComponent';

export default {
	title: 'Components/Utilities/ErrorBoundary',
	component: ErrorBoundary,
} as ComponentMeta<typeof ErrorBoundary>;

export const Standard: ComponentStory<typeof ErrorBoundary> = () => {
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

export const WithFallback: ComponentStory<
	typeof ErrorBoundary
> = () => {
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

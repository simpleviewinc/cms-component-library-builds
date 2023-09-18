import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';

import ErrorBoundary from './ErrorBoundary';
import Button from '../Button';
import { useToggle } from '../../hooks';

export default {
	title: 'Utilities/ErrorBoundary',
	component: ErrorBoundary,
} as ComponentMeta<typeof ErrorBoundary>;

const ErrorComponent = ({ throwError }: { throwError: boolean }) => {
	if (throwError) {
		throw new Error('ErrorComponent');
	}

	return <p style={{ marginTop: '0.5rem' }}>No errors here...</p>;
};

export const Standard: ComponentStory<typeof ErrorBoundary> = () => {
	const [throwError, toggleError] = useToggle(false);

	return (
		<>
			<p style={{ marginBottom: '0.5rem' }}>
				This text should still be visible if an error is thrown.
			</p>
			<ErrorBoundary name="My cool component">
				<Button onClick={toggleError}>Throw an error</Button>
				<ErrorComponent throwError={throwError} />
			</ErrorBoundary>
		</>
	);
};

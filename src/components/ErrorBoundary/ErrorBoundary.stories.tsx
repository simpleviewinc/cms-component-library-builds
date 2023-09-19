import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';

import ErrorBoundary from './ErrorBoundary';
import Button from '../Button';
import { useToggle } from '../../hooks';

export default {
	title: 'Components/Utilities/ErrorBoundary',
	component: ErrorBoundary,
} as ComponentMeta<typeof ErrorBoundary>;

const ErrorComponent = ({ throwError }: { throwError: boolean }) => {
	if (throwError) {
		throw new Error('Ooops, I broke it... on purpose! XD');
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
			<ErrorBoundary name='My cool component'>
				<Button onClick={toggleError}>Throw an error</Button>
				<ErrorComponent throwError={throwError} />
			</ErrorBoundary>
		</>
	);
};

export const WithFallback: ComponentStory<
	typeof ErrorBoundary
> = () => {
	const [throwError, toggleError] = useToggle(false);

	return (
		<>
			<p style={{ marginBottom: '0.5rem' }}>
				This text should still be visible if an error is thrown.
			</p>
			<ErrorBoundary fallback={<p>I am a fallback</p>}>
				<Button onClick={toggleError}>Throw an error</Button>
				<ErrorComponent throwError={throwError} />
			</ErrorBoundary>
		</>
	);
};

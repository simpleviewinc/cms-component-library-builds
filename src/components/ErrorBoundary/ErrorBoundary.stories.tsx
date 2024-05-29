import { Meta, StoryFn } from '@storybook/react';
import React from 'react';

import ErrorBoundary from './ErrorBoundary';
import ErrorTestComponent from './ErrorTestComponent';
import Button from '../Button';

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
			<ErrorBoundary name='Error Test Component'>
				<ErrorTestComponent />
			</ErrorBoundary>
		</>
	);
};
Standard.args = {};
Standard.argTypes = {
	name: {
		control: {
			type: false,
		},
	},
	fallback: {
		control: {
			type: false,
		},
	},
	children: {
		control: {
			type: false,
		},
	},
	propagate: {
		table: {
			defaultValue: { summary: 'parent' },
		},
	},
};

export const WithFallback: StoryFn<typeof ErrorBoundary> = () => {
	return (
		<>
			<p style={{ marginBottom: '0.5rem' }}>
				This text should still be visible if an error is thrown.
			</p>
			<ErrorBoundary
				fallback={
					<p>
						This text is displayed when an error is thrown
						instead of the default error message.
					</p>
				}
			>
				<ErrorTestComponent />
			</ErrorBoundary>
		</>
	);
};
WithFallback.args = {};
WithFallback.argTypes = Standard.argTypes;

export const Nesting: StoryFn<typeof ErrorBoundary> = (args) => {
	return (
		<>
			<ErrorBoundary name='Parent error boundary'>
				<div
					style={{
						padding: '1rem',
						border: '1.5px solid green',
						borderRadius: '0.5rem',
					}}
				>
					<p style={{ margin: '1rem 0' }}>
						Parent error boundary, this text should be
						visible when an error is thrown unless{' '}
						<code>propagate</code> is set to{' '}
						<code>parent</code> (default behavior).
					</p>
					<ErrorBoundary
						{...args}
						name='This error boundary'
					>
						<div
							style={{
								padding: '1rem',
								border: '1.5px solid orange',
								borderRadius: '0.5rem',
							}}
						>
							<p style={{ margin: '1rem 0' }}>
								The <code>propagate</code> prop is
								applied to this error boundary, this
								text should be visible when an error is
								thrown if <code>propagate</code> is set
								to <code>child</code>.
							</p>
							<ErrorBoundary name='Child error boundary'>
								<div
									style={{
										padding: '1rem',
										border: '1.5px solid red',
										borderRadius: '0.5rem',
									}}
								>
									<p style={{ margin: '1rem 0' }}>
										Child error boundary, this text
										will never be visible when an
										error is thrown because the
										error will happen within this
										error boundary.
									</p>
									<ErrorTestComponent />
								</div>
							</ErrorBoundary>
						</div>
					</ErrorBoundary>
				</div>
			</ErrorBoundary>
			<br />
			<p>
				<b>Note</b>: Once an error is thrown, changing the{' '}
				<code>propagate</code> prop has no effect.
			</p>
		</>
	);
};
Nesting.args = {
	propagate: 'parent',
};
Nesting.argTypes = Standard.argTypes;

export const ForwardRef: StoryFn<typeof ErrorBoundary> = () => {
	const ref = React.useRef<HTMLButtonElement>(null);

	return (
		<>
			<p>Clicking the button should log the ref to the console</p>
			<Button
				ref={ref}
				onClick={() => {
					// eslint-disable-next-line no-console
					console.log(ref.current);
				}}
			>
				Click me
			</Button>
		</>
	);
};
ForwardRef.args = {};
ForwardRef.argTypes = Standard.argTypes;

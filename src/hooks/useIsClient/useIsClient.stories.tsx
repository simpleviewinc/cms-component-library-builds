import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-webpack5';
import useIsClient from './useIsClient';

const UseIsClientDemo = () => {
	const isClient = useIsClient();

	return (
		<div style={{ padding: '20px' }}>
			<h2>useIsClient Hook Demo</h2>
			<div style={{ marginTop: '10px' }}>
				<strong>Is Client:</strong>{' '}
				<span style={{ color: isClient ? 'green' : 'red' }}>
					{isClient ? 'true' : 'false'}
				</span>
			</div>

			<div
				style={{
					marginTop: '20px',
					padding: '10px',
					border: '1px solid #ccc',
				}}
			>
				<h3>Example: Conditional Client-Only Content</h3>
				{isClient ? (
					<div>
						<p>This content only renders on the client</p>
						<p>
							Current time:{' '}
							{new Date().toLocaleTimeString()}
						</p>
						<p>Window width: {window.innerWidth}px</p>
					</div>
				) : (
					<p>⏳ Loading client content...</p>
				)}
			</div>
		</div>
	);
};

export default {
	title: 'Hooks/Use Is Client',
	component: UseIsClientDemo,
} as Meta<typeof UseIsClientDemo>;

type Story = StoryObj<typeof UseIsClientDemo>;

export const Default: Story = {};

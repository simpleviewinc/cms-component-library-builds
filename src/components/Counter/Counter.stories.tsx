import React from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import Counter, { type CounterProps } from './Counter';

export default {
	title: 'UI Controls/Counter',
	component: Counter,
} as Meta<typeof Counter>;

const Template: StoryFn<typeof Counter> = (args: CounterProps) => {
	return (
		<div
			style={{
				padding: '28px',
				width: '212px',
				border: '1px solid var(--gray-200)',
				borderRadius: '1rem',
			}}
		>
			<Counter {...args} />
		</div>
	);
};

export const Default = Template.bind({});
Default.args = {
	value: 4,
	maxValue: 15,
	minValue: 0,
};

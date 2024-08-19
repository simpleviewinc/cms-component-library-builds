import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import Counter, { type CounterProps } from './Counter';

export default {
	title: 'UI Controls/Counter',
	component: Counter,
} as Meta<typeof Counter>;

const Template: StoryFn<typeof Counter> = (args: CounterProps) => {
	return (
		<div style={{ padding: '1rem', width: '300px' }}>
			<Counter {...args} />
		</div>
	);
};

export const Default = Template.bind({});
Default.args = {};

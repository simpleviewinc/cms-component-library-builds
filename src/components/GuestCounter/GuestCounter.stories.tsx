import React from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import GuestCounter, { type GuestCounterProps } from './GuestCounter';

export default {
	title: 'UI Controls/LEO/Guest Counter',
	component: GuestCounter,
} as Meta<typeof GuestCounter>;

const Template: StoryFn<typeof GuestCounter> = (
	args: GuestCounterProps,
) => {
	return (
		<div style={{ display: 'flex', justifyContent: 'center' }}>
			<GuestCounter {...args} />
		</div>
	);
};

export const Default = Template.bind({});
Default.args = {
	value: 1,
	maxValue: 99,
};

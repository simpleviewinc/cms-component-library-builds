import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import GuestCounter, { type GuestCounterProps } from './GuestCounter';

export default {
	title: 'UI Controls/LEO/Guest Counter',
	component: GuestCounter,
} as Meta<typeof GuestCounter>;

const Template: StoryFn<typeof GuestCounter> = (
	args: GuestCounterProps,
) => {
	return <GuestCounter {...args} />;
};

export const Default = Template.bind({});
Default.args = {};

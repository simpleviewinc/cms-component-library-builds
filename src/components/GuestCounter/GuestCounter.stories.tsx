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
	const [value, setValue] = React.useState('0');

	function handleClick(newValue: string) {
		setValue(() => newValue);
	}

	return (
		<GuestCounter
			handleClick={handleClick}
			value={value}
			{...args}
		/>
	);
};

export const Default = Template.bind({});
Default.args = {};

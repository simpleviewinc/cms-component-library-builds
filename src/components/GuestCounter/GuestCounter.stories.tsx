import React, { useEffect } from 'react';
import { Meta, StoryFn } from '@storybook/react';
import GuestCounter, { type GuestCounterProps } from './GuestCounter';

export default {
	title: 'UI Controls/LEO/Guest Counter',
	component: GuestCounter,
} as Meta<typeof GuestCounter>;

const Template: StoryFn<typeof GuestCounter> = (
	args: GuestCounterProps,
) => {
	const { value, ...rest } = args;
	const [stateValue, setStateValue] = React.useState<string | number>(
		0,
	);

	function handleClick(newValue: number | string) {
		setStateValue(() => newValue);
	}

	useEffect(() => {
		if (value === undefined) return;
		setStateValue(value);
	}, [value]);

	return (
		<div style={{ display: 'flex', justifyContent: 'center' }}>
			<GuestCounter
				value={stateValue}
				{...rest}
				onValueChange={handleClick}
			/>
		</div>
	);
};

export const Default = Template.bind({});
Default.args = {
	value: 0,
	max: 99,
};

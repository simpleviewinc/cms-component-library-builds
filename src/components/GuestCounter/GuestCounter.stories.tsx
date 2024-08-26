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
	const { initialValue, ...rest } = args;
	const [stateValue, setStateValue] = React.useState(0);

	function handleClick(newValue: number) {
		setStateValue(() => newValue);
	}

	useEffect(() => {
		if (!initialValue) return;
		setStateValue(initialValue);
	}, [initialValue]);

	return (
		<div style={{ display: 'flex', justifyContent: 'center' }}>
			<GuestCounter
				initialValue={stateValue}
				{...rest}
				onValueChange={handleClick}
			/>
		</div>
	);
};

export const Default = Template.bind({});
Default.args = {
	initialValue: 0,
	max: 99,
};

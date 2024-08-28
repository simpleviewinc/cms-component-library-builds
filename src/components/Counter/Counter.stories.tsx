import React, { useEffect } from 'react';
import { Meta, StoryFn } from '@storybook/react';
import Counter, { type CounterProps } from './Counter';

export default {
	title: 'UI Controls/Counter',
	component: Counter,
} as Meta<typeof Counter>;

const Template: StoryFn<typeof Counter> = (args: CounterProps) => {
	const { value, ...rest } = args;
	const [stateValue, setStateValue] = React.useState<number | string>(
		0,
	);

	function handleUpdate(newValue: number | string) {
		setStateValue(() => newValue);
	}

	useEffect(() => {
		if (value === undefined) return;
		setStateValue(value);
	}, [value]);

	return (
		<div
			style={{
				padding: '28px',
				width: '212px',
				border: '1px solid var(--gray-200)',
				borderRadius: '1rem',
			}}
		>
			<Counter
				value={stateValue}
				{...rest}
				onValueChange={handleUpdate}
			/>
		</div>
	);
};

export const Default = Template.bind({});
Default.args = {
	value: 0,
	max: 15,
};

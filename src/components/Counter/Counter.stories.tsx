import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import Counter, { type CounterProps } from './Counter';

export default {
	title: 'UI Controls/Counter',
	component: Counter,
} as Meta<typeof Counter>;

const Template: StoryFn<typeof Counter> = (args: CounterProps) => {
	const [value, setValue] = React.useState('0');

	function handleClick(newValue: string) {
		setValue(() => newValue);
	}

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
				handleClick={handleClick}
				value={value}
				{...args}
			/>
		</div>
	);
};

export const Default = Template.bind({});
Default.args = {
	max: '15',
};

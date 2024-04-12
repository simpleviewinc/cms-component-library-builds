import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import DateButton, { type DateButtonProps } from './DateButton';

export default {
	title: 'UI Controls/LEO/Date Picker/Date Button',
	component: DateButton,
} as Meta<typeof DateButton>;

const Template: StoryFn<typeof DateButton> = (
	args: DateButtonProps,
) => {
	return <DateButton {...args} />;
};

export const Default = Template.bind({});
Default.args = {
	size: 'sm',
	dayOfMonth: 1,
	active: false,
	selected: false,
	rangePosition: 'middle',
	disabled: false,
	'aria-label': 'Monday, January 1st, 2024',
};
Default.argTypes = {
	disabled: {
		description: 'Disables the input',
		table: {
			type: {
				summary: 'boolean',
			},
		},
	},
	'aria-label': {
		description:
			'Sets the `aria-label` of the input, should be set to a descriptive name for accessibility',
	},
};

export const Example: StoryFn<typeof DateButton> = () => {
	return (
		<div
			style={{
				display: 'grid',
				gridTemplateColumns: 'repeat(7, min-content)',
				gap: 6,
			}}
		>
			<DateButton
				size='sm'
				dayOfMonth={31}
				disabled
			/>
			<DateButton
				size='sm'
				dayOfMonth={1}
			/>
			<DateButton
				size='sm'
				dayOfMonth={2}
			/>
			<DateButton
				size='sm'
				dayOfMonth={3}
			/>
			<DateButton
				size='sm'
				dayOfMonth={4}
				active
			/>
			<DateButton
				size='sm'
				dayOfMonth={5}
				selected
				rangePosition='middle'
			/>
			<DateButton
				size='sm'
				dayOfMonth={6}
				disabled
				selected
				rangePosition='trailing-edge'
			/>
			<DateButton
				size='sm'
				dayOfMonth={7}
				disabled
				selected
				rangePosition='leading-edge'
			/>
			<DateButton
				size='sm'
				dayOfMonth={8}
				selected
				rangePosition='middle'
			/>
			<DateButton
				size='sm'
				dayOfMonth={9}
				selected
				rangePosition='middle'
			/>
			<DateButton
				size='sm'
				dayOfMonth={10}
				active
			/>
			<DateButton
				size='sm'
				dayOfMonth={11}
			/>
			<DateButton
				size='sm'
				dayOfMonth={12}
			/>
			<DateButton
				size='sm'
				dayOfMonth={13}
				disabled
			/>
		</div>
	);
};

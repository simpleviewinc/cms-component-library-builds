import React from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import DropdownInput, {
	type DropdownInputProps,
} from './DropdownInput';

export default {
	title: 'UI Controls/Inputs/Dropdown',
	component: DropdownInput,
} as Meta<typeof DropdownInput>;

const Template: StoryFn<typeof DropdownInput> = (
	args: Omit<DropdownInputProps, 'onChange'>,
) => {
	return (
		<div
			style={{
				minHeight: '400px',
			}}
		>
			<DropdownInput
				onChange={(e) => {
					// eslint-disable-next-line no-console
					console.log(
						'Updated onChange value:',
						e.target.value,
					);
				}}
				{...args}
			/>
		</div>
	);
};

export const Dropdown = Template.bind({});
Dropdown.args = {
	label: 'This is a label',
	name: 'This is a name',
	options: [
		{
			value: 'one',
			label: 'One',
		},
		{
			value: 'two',
			label: 'Two',
		},
		{
			value: 'three',
			label: 'Three',
		},
		{
			value: 'four',
			label: 'Four',
		},
		{
			value: 'five',
			label: 'Five',
		},
		{
			value: 'six',
			label: 'Six',
		},
		{
			value: 'seven',
			label: 'Seven',
		},
		{
			value: 'eight',
			label: 'Eight',
		},
		{
			value: 'nine',
			label: 'Nine',
		},
		{
			value: 'ten',
			label: 'Ten',
		},
	],
	id: 'this-is-an-id',
	hint: 'This is a hint',
	placeholder: 'This is a placeholder',
	isClearable: true,
	disabled: false,
	labelHidden: false,
};
Dropdown.argTypes = {
	name: {
		type: { name: 'string', required: true },
	},
	label: {
		type: { name: 'string', required: true },
	},
	id: {
		description:
			'The ID attribute of the input element, using spaces in the ID will break some functionality',
		table: {
			type: {
				summary: 'string',
			},
		},
	},
	placeholder: {
		description: 'The placeholder text of the input element',
		table: {
			type: {
				summary: 'string',
			},
		},
	},
	disabled: {
		description: 'Disables the input',
		table: {
			type: {
				summary: 'boolean',
			},
		},
	},
	defaultValue: {
		type: { name: 'string', required: false },
		table: {
			type: {
				summary: 'string',
			},
		},
	},
};

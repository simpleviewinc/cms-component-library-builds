import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import DropdownInput, { type DropdownInputProps } from './DropdownInput';

export default {
	title: 'System Assets/Inputs/Dropdown',
	component: DropdownInput,
} as Meta<typeof DropdownInput>;

const Template: StoryFn<typeof DropdownInput> = (
	args: DropdownInputProps,
) => {
	return <DropdownInput {...args} />;
};

export const Dropdown = Template.bind({});
Dropdown.args = {
	id: 'This is an ID',
	label: 'This is a label',
	name: 'This is a name',
	hint: 'This is a hint',
	disabled: false,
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
	],
};
Dropdown.argTypes = {
	name: {
		type: { name: 'string', required: true },
	},
	label: {
		type: { name: 'string', required: true },
	},
	id: {
		description: 'The ID attribute of the input element',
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
};
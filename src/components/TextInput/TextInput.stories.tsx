import React from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import TextInput, { type TextInputProps } from './TextInput';

export default {
	title: 'UI Controls/Inputs/Text',
	component: TextInput,
} as Meta<typeof TextInput>;

const Template: StoryFn<typeof TextInput> = (args: TextInputProps) => {
	return <TextInput {...args} />;
};

export const Text = Template.bind({});
Text.args = {
	label: 'This is a label',
	name: 'text-input-example',
	id: 'text-input-example',
	hint: 'This is a hint.',
	placeholder: 'This is placeholder text',
	variant: 'sm',
	disabled: false,
	labelHidden: false,
};
Text.argTypes = {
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

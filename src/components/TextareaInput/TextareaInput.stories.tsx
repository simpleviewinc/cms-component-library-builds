import React from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import TextareaInput, {
	type TextareaInputProps,
} from './TextareaInput';

export default {
	title: 'UI Controls/Inputs/Textarea',
	component: TextareaInput,
} as Meta<typeof TextareaInput>;

const Template: StoryFn<typeof TextareaInput> = (
	args: TextareaInputProps,
) => {
	return <TextareaInput {...args} />;
};

export const Textarea = Template.bind({});
Textarea.args = {
	label: 'This is a label',
	name: 'example-textarea-input',
	id: 'example-textarea-input',
	hint: 'This is a hint',
	placeholder: 'This is a placeholder',
	rows: 5,
	disabled: false,
	labelHidden: false,
};
Textarea.argTypes = {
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
	rows: {
		description: 'Sets the height of the textarea in rows of text',
		control: {
			type: 'range',
			min: 1,
			step: 1,
		},
		table: {
			defaultValue: {
				summary: '5',
			},
			type: {
				summary: 'number',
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

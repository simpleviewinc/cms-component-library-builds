import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import TextInput, { type TextInputProps } from './TextInput';

export default {
	title: 'System Assets/Inputs/Text',
	component: TextInput,
} as Meta<typeof TextInput>;

const Template: StoryFn<typeof TextInput> = (
	args: TextInputProps,
) => {
	return <TextInput {...args} />;
};

export const Text = Template.bind({});
Text.args = {
	label: 'This is a label',
	name: 'text-input-example',
	hint: 'This is a hint.',
	placeholder: 'This is placeholder text',
	inputSize: 'sm',
	disabled: false,
};

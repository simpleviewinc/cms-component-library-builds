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

export const Default = Template.bind({});
Default.args = {};

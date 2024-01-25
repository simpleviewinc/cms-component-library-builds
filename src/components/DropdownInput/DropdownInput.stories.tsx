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

export const Default = Template.bind({});
Default.args = {};

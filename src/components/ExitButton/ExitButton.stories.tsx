import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import ExitButton, { type ExitButtonProps } from './ExitButton';

export default {
	title: 'UI Controls/Exit Button',
	component: ExitButton,
} as Meta<typeof ExitButton>;

const Template: StoryFn<typeof ExitButton> = (
	args: ExitButtonProps,
) => {
	return <ExitButton {...args} />;
};

export const Default = Template.bind({});
Default.args = {
	buttonType: 'button',
	label: 'Exit',
  disabled: false,
};
Default.parameters = {
	backgrounds: {
		default: 'dark',
	},
};

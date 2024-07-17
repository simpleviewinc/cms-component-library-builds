import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import ExpandButton, { type ExpandButtonProps } from './ExpandButton';

export default {
	title: 'UI Controls/Expand Button',
	component: ExpandButton,
} as Meta<typeof ExpandButton>;

const buttonArgs: ExpandButtonProps = {
	icon: {
		name: 'images',
	},
	children: '(52)',
};

const Template: StoryFn<typeof ExpandButton> = (
	args: ExpandButtonProps,
) => {
	return <ExpandButton {...args} />;
};

export const Default = Template.bind({});
Default.args = buttonArgs;

export const Disabled = Template.bind({});
Disabled.args = {
	...buttonArgs,
	disabled: true,
};

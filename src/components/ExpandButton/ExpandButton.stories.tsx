import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import ExpandButton, { type ExpandButtonProps } from './ExpandButton';

export default {
	title: 'UI Controls/Expand Button',
	component: ExpandButton,
} as Meta<typeof ExpandButton>;

type ExpandButtonArgs = ExpandButtonProps & {
	disabled?: boolean;
};

const buttonArgs: ExpandButtonProps = {
	icon: {
		name: 'images',
	},
	children: '(52)',
};

const Template: StoryFn<ExpandButtonArgs> = (
	args: ExpandButtonArgs,
) => {
	return <ExpandButton {...args} />;
};

export const Default = Template.bind({});
Default.args = buttonArgs;

Default.argTypes = {
	disabled: {
		control: {
			type: 'boolean',
		},
		defaultValue: false,
	},
};

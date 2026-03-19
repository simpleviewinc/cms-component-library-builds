import React from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import { faImages } from '@fortawesome/sharp-regular-svg-icons';
import ExpandButton, { type ExpandButtonProps } from './ExpandButton';

export default {
	title: 'UI Controls/Expand Button',
	component: ExpandButton,
} as Meta<typeof ExpandButton>;

const buttonArgs: ExpandButtonProps = {
	icon: faImages,
	children: '(52)',
	disabled: false,
};

const Template: StoryFn<typeof ExpandButton> = (
	args: ExpandButtonProps,
) => {
	return <ExpandButton {...args} />;
};

export const Default = Template.bind({});
Default.args = buttonArgs;

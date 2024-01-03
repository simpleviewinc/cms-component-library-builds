import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import PlayButton, { type PlayButtonProps } from './PlayButton';

export default {
	title: 'System Assests/Play Button',
	component: PlayButton,
} as Meta<typeof PlayButton>;

const Template: StoryFn<typeof PlayButton> = (
	args: PlayButtonProps,
) => {
	return <PlayButton {...args} />;
};

export const LargeSolid = Template.bind({});
LargeSolid.args = {
	variant: 'solid',
	size: 'large',
};

export const MediumSolid = Template.bind({});
MediumSolid.args = {
	variant: 'solid',
	size: 'medium',
};

export const LargeOutline = Template.bind({});
LargeOutline.args = {
	variant: 'outline',
	size: 'large',
};
import React from 'react';
import { ComponentMeta, ComponentStory } from '@storybook/react';
import PlayButton, { type PlayButtonProps } from './PlayButton';

export default {
	title: 'Components/Structure/Panels/Panel',
	component: PlayButton,
} as ComponentMeta<typeof PlayButton>;

const Template: ComponentStory<typeof PlayButton> = (
	args: PlayButtonProps,
) => {
	return <PlayButton {...args} />;
};

export const LargeSolid = Template.bind({});
LargeSolid.args = {
	style: 'solid',
	size: 'large',
};

export const MediumSolid = Template.bind({});
MediumSolid.args = {
	style: 'solid',
	size: 'medium',
};

export const LargeOutline = Template.bind({});
LargeOutline.args = {
	style: 'outline',
	size: 'large',
};
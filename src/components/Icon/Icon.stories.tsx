import React from 'react';
import { ComponentMeta, ComponentStory } from '@storybook/react';
import Icon from './Icon';

export default {
	title: 'Components/UI/Elements/Icon',
	component: Icon,
} as ComponentMeta<typeof Icon>;

const Template: ComponentStory<typeof Icon> = (args) => (
	<Icon {...args} />
);

export const SolidIcon = Template.bind({});
SolidIcon.args = {
	name: 'game-console-handheld',
};

export const SharpIcon = Template.bind({});
SharpIcon.args = {
	name: 'game-console-handheld',
	appearance: 'sharp',
};

export const RegularIcon = Template.bind({});
RegularIcon.args = {
	name: 'game-console-handheld',
	appearance: 'regular',
};

export const BrandIcon = Template.bind({});
BrandIcon.args = {
	name: 'playstation',
	appearance: 'brands',
};

export const DuotoneIcon = Template.bind({});
DuotoneIcon.args = {
	name: 'game-console-handheld',
	appearance: 'duotone',
};

export const LightIcon = Template.bind({});
LightIcon.args = {
	name: 'game-console-handheld',
	appearance: 'light',
};

export const ThinIcon = Template.bind({});
ThinIcon.args = {
	name: 'game-console-handheld',
	appearance: 'thin',
};

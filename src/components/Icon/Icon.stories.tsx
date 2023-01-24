import React from 'react';
import { ComponentMeta, ComponentStory } from '@storybook/react';
import Icon from './Icon';

export default {
	title: 'Icon',
	component: Icon,
} as ComponentMeta<typeof Icon>;

const Template: ComponentStory<typeof Icon> = (args) => (
	<Icon {...args} />
);

export const SolidIcon = Template.bind({});
SolidIcon.args = {
	name: 'game-console-handheld',
	className: 'large',
};

export const SharpIcon = Template.bind({});
SharpIcon.args = {
	name: 'game-console-handheld',
	appearance: 'sharp',
	className: 'large',
};

export const RegularIcon = Template.bind({});
RegularIcon.args = {
	name: 'game-console-handheld',
	appearance: 'regular',
	className: 'large',
};

export const BrandIcon = Template.bind({});
BrandIcon.args = {
	name: 'playstation',
	appearance: 'brands',
	className: 'large',
};

export const DuotoneIcon = Template.bind({});
DuotoneIcon.args = {
	name: 'game-console-handheld',
	appearance: 'duotone',
	className: 'large',
};

export const DuotoneIconInverted = Template.bind({});
DuotoneIconInverted.args = {
	name: 'game-console-handheld',
	appearance: 'duotone',
	className: 'large invert-color',
};

export const LightIcon = Template.bind({});
LightIcon.args = {
	name: 'game-console-handheld',
	appearance: 'light',
	className: 'large',
};

export const ThinIcon = Template.bind({});
ThinIcon.args = {
	name: 'game-console-handheld',
	appearance: 'thin',
	className: 'large',
};

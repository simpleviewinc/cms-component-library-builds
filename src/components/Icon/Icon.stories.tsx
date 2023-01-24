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
	name: 'gamepad',
	className: 'large',
};

export const RegularIconWithInvertedColor = Template.bind({});
RegularIconWithInvertedColor.args = {
	name: 'chess-rook',
	appearance: 'regular',
	className: 'large invert-color',
};

export const BrandIcon = Template.bind({});
BrandIcon.args = {
	name: 'instagram',
	appearance: 'brands',
	className: 'large',
};

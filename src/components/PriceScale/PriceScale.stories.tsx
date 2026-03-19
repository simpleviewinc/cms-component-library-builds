import React from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import PriceScale from './PriceScale';

export default {
	title: 'System Assets/Price Scale',
	component: PriceScale,
} as Meta<typeof PriceScale>;

const Template: StoryFn<typeof PriceScale> = (args) => (
	<PriceScale {...args} />
);

export const Level1 = Template.bind({});
Level1.args = {
	level: 1,
};

export const Level2 = Template.bind({});
Level2.args = {
	level: 2,
};

export const Level3 = Template.bind({});
Level3.args = {
	level: 3,
};

export const Level4 = Template.bind({});
Level4.args = {
	level: 4,
};

export const Level5 = Template.bind({});
Level5.args = {
	level: 5,
};

export const Euros = Template.bind({});
Euros.args = {
	level: 3,
	sign: '€',
};

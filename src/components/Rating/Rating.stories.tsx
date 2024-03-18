import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import Rating from './Rating';
import DemoSvg from './DemoSvg';

export default {
	title: 'System Assets/Rating',
	component: Rating,
} as Meta<typeof Rating>;

const Template: StoryFn<typeof Rating> = (args) => <Rating {...args} />;

export const Standard = Template.bind({});
Standard.args = {
	rating: 4,
	ratingType: 'tripAdvisor',
	colorVariant: 'black',
	totalRatings: 2725,
	ratingLink: 'http://simpleviewinc.com',
};

export const Custom = Template.bind({});
Custom.args = {
	rating: 4.5,
	ratingType: 'custom',
	colorVariant: 'black',
	totalRatings: 2024,
	ratingLink: 'http://simpleviewinc.com',
	customIconShape: 'circle',
	customLeadingImage: <DemoSvg />,
};

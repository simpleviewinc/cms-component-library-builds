/* eslint-disable @typescript-eslint/no-non-null-assertion */
import React from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import Rating from './Rating';
import DemoSvg from './DemoSvg';
import { lodging } from '../../utils/test-data';

export default {
	title: 'System Assets/Rating',
	component: Rating,
} as Meta<typeof Rating>;

const Template: StoryFn<typeof Rating> = (args) => <Rating {...args} />;

export const Standard = Template.bind({});
Standard.args = {
	rating: lodging.rating!.rating,
	ratingType: 'tripAdvisor',
	totalRatings: 2725,
	ratingLink: lodging.rating!.link,
	tripAdvisorRatingImageUrl: lodging.rating!.image,
};
Standard.argTypes = {
	rating: {
		control: {
			step: 0.5,
			min: 0.5,
			max: 5,
		},
	},
};

export const Custom = Template.bind({});
Custom.args = {
	rating: 4.5,
	ratingType: 'custom',
	totalRatings: 2024,
	ratingLink: 'http://simpleviewinc.com',
	customIconShape: 'circle',
	customLeadingImage: <DemoSvg />,
};

import { Meta, StoryFn } from '@storybook/react';
import React from 'react';
import Tidbit, { TidbitProps } from './Tidbit';
import * as testData from '../../utils/test-data';

export default {
	title: 'Widgets/Tidbit',
	component: Tidbit,
} as Meta<typeof Tidbit>;

const Template: StoryFn<typeof Tidbit> = (args: TidbitProps) => {
	return <Tidbit {...args} />;
};

export const Default = Template.bind({});
Default.args = {
	data: testData.slide,
	listingsCategoryMap: testData.listingsCategoryMap,
	sizeVariant: 'sm',
};

export const Attraction = Template.bind({});
Attraction.args = {
	data: {
		...testData.attraction,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
};

export const Blog = Template.bind({});
Blog.args = {
	data: testData.blog,
	listingsCategoryMap: testData.listingsCategoryMap,
};

export const Event = Template.bind({});
Event.args = {
	data: {
		...testData.event,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
};

export const Lodging = Template.bind({});
Lodging.args = {
	data: {
		...testData.accommodation,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
};

export const Offer = Template.bind({});
Offer.args = {
	data: {
		...testData.offer,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
};

export const Restaurant = Template.bind({});
Restaurant.args = {
	data: {
		...testData.restaurant,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
};

export const Tour = Template.bind({});
Tour.args = {
	data: {
		...testData.tour,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
};

export const Trail = Template.bind({});
Trail.args = {
	data: testData.trail,
	listingsCategoryMap: testData.listingsCategoryMap,
};

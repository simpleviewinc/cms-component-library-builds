import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import Postcard, { PostcardProps } from './Postcard';
import * as testData from '../../utils/test-data';

export default {
	title: 'Components/Molecules/Postcard',
	component: Postcard,
} as ComponentMeta<typeof Postcard>;

const listingsCategoryMap = {
	accommodation: [1],
	restaurant: [2],
	attraction: [3],
	tour: [4],
};

const Template: ComponentStory<typeof Postcard> = (
	args: PostcardProps,
) => {
	return <Postcard {...args} />;
};

export const Accommodation = Template.bind({});
Accommodation.args = {
	data: {
		...testData.accommodation,
		hasTripBuilder: true,
		variant: 'one-across',
	},
	listingsCategoryMap,
};

export const Restaurant = Template.bind({});
Restaurant.args = {
	data: {
		...testData.restaurant,
		hasTripBuilder: true,
		variant: 'one-across',
	},
	listingsCategoryMap,
};

export const Event = Template.bind({});
Event.args = {
	data: {
		...testData.event,
		hasTripBuilder: true,
		variant: 'one-across',
	},
	listingsCategoryMap,
};

export const Tour = Template.bind({});
Tour.args = {
	data: {
		...testData.tour,
		hasTripBuilder: true,
		variant: 'one-across',
	},
	listingsCategoryMap,
};

export const Trail = Template.bind({});
Trail.args = {
	data: testData.trail,
	listingsCategoryMap,
	variant: 'one-across',
};

export const Attraction = Template.bind({});
Attraction.args = {
	data: {
		...testData.attraction,
		hasTripBuilder: true,
		variant: 'one-across',
	},
	listingsCategoryMap,
};

export const Blog = Template.bind({});
Blog.args = {
	data: testData.blog,
	listingsCategoryMap,
	variant: 'one-across',
};

export const Offer = Template.bind({});
Offer.args = {
	data: {
		...testData.offer,
		hasTripBuilder: true,
		variant: 'one-across',
	},
	listingsCategoryMap,
};

export const MediaGallery = Template.bind({});
MediaGallery.args = {
	data: testData.mediaGallery,
	listingsCategoryMap,
	variant: 'one-across',
};

export const NavItem = Template.bind({});
NavItem.args = {
	data: testData.navItem,
	listingsCategoryMap,
	variant: 'one-across',
};

export const Slide = Template.bind({});
Slide.args = {
	data: testData.slide,
	listingsCategoryMap,
	variant: 'one-across',
};

export const Video = Template.bind({});
Video.args = {
	data: testData.video,
	listingsCategoryMap,
	variant: 'one-across',
};

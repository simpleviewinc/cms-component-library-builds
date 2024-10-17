import { Meta, StoryFn } from '@storybook/react';
import React from 'react';
import Postcard, { PostcardProps } from './Postcard';
import * as testData from '../../utils/test-data';

export default {
	title: 'Widgets/Postcard',
	component: Postcard,
} as Meta<typeof Postcard>;

const { listingsCategoryMap } = testData;

const Template: StoryFn<typeof Postcard> = (args: PostcardProps) => {
	return (
		<div style={{ paddingTop: '1rem' }}>
			<Postcard {...args} />
		</div>
	);
};

export const Lodging = Template.bind({});
Lodging.args = {
	data: {
		...testData.accommodation,
		hasTripBuilder: true,
	},
	listingsCategoryMap,
};

export const Restaurant = Template.bind({});
Restaurant.args = {
	data: {
		...testData.restaurant,
		hasTripBuilder: true,
	},
	listingsCategoryMap,
};

export const Event = Template.bind({});
Event.args = {
	data: {
		...testData.event,
		hasTripBuilder: true,
	},
	listingsCategoryMap,
};

export const Tour = Template.bind({});
Tour.args = {
	data: {
		...testData.tour,
		hasTripBuilder: true,
	},
	listingsCategoryMap,
};

export const Trail = Template.bind({});
Trail.args = {
	data: testData.trail,
	listingsCategoryMap,
};

export const Attraction = Template.bind({});
Attraction.args = {
	data: {
		...testData.attraction,
		hasTripBuilder: true,
	},
	listingsCategoryMap,
};

export const Blog = Template.bind({});
Blog.args = {
	data: testData.blog,
	listingsCategoryMap,
};

export const Offer = Template.bind({});
Offer.args = {
	data: {
		...testData.offer,
		hasTripBuilder: true,
	},
	listingsCategoryMap,
};

export const MediaGallery = Template.bind({});
MediaGallery.args = {
	data: testData.mediaGallery,
	listingsCategoryMap,
};

export const NavItem = Template.bind({});
NavItem.args = {
	data: testData.navItem,
	listingsCategoryMap,
};

export const Default = Template.bind({});
Default.args = {
	data: testData.slide,
	listingsCategoryMap,
};

export const Sponsored = Template.bind({});
Sponsored.args = {
	data: { isDTN: true, ...testData.slide },
	listingsCategoryMap,
};

export const Video = Template.bind({});
Video.args = {
	data: testData.video,
	listingsCategoryMap,
};

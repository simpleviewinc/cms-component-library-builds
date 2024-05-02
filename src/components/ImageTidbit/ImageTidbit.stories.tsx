import { Meta, StoryFn } from '@storybook/react';
import React from 'react';
import ImageTidbit, { ImageTidbitProps } from './ImageTidbit';
import * as testData from '../../utils/test-data';

export default {
	title: 'Widgets/ImageTidbit',
	component: ImageTidbit,
} as Meta<typeof ImageTidbit>;

const Template: StoryFn<typeof ImageTidbit> = (
	args: ImageTidbitProps,
) => {
	return <ImageTidbit {...args} />;
};

export const Default = Template.bind({});
Default.args = {
	data: testData.slide,
	listingsCategoryMap: testData.listingsCategoryMap,
	sizeVariant: 'sm',
	hidePhotoCredit: false,
};

export const Attraction = Template.bind({});
Attraction.args = {
	data: {
		...testData.attraction,
		hasTripBuilder: true,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
	sizeVariant: 'sm',
};

export const Blog = Template.bind({});
Blog.args = {
	data: testData.blog,
	listingsCategoryMap: testData.listingsCategoryMap,
	sizeVariant: 'sm',
};

export const Event = Template.bind({});
Event.args = {
	data: {
		...testData.event,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
	sizeVariant: 'sm',
};

export const Lodging = Template.bind({});
Lodging.args = {
	data: {
		...testData.accommodation,
		hasTripBuilder: true,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
	sizeVariant: 'sm',
};

export const MediaGallery = Template.bind({});
MediaGallery.args = {
	data: testData.mediaGallery,
	listingsCategoryMap: testData.listingsCategoryMap,
	sizeVariant: 'sm',
};

export const NavItem = Template.bind({});
NavItem.args = {
	data: testData.navItem,
	listingsCategoryMap: testData.listingsCategoryMap,
	sizeVariant: 'sm',
};

export const Offer = Template.bind({});
Offer.args = {
	data: {
		...testData.offer,
		hasTripBuilder: true,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
	sizeVariant: 'sm',
};

export const Restaurant = Template.bind({});
Restaurant.args = {
	data: {
		...testData.restaurant,
		hasTripBuilder: true,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
	sizeVariant: 'sm',
};

export const Tour = Template.bind({});
Tour.args = {
	data: {
		...testData.tour,
		hasTripBuilder: true,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
	sizeVariant: 'sm',
};

export const Trail = Template.bind({});
Trail.args = {
	data: {
		...testData.trail,
		hasTripBuilder: true,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
	sizeVariant: 'sm',
};

// Hide the `hidePhotoCredit` control from non-default variants
const hidePhotoCreditControl = {
	hidePhotoCredit: {
		table: {
			disable: true,
		},
	},
};

Attraction.argTypes = hidePhotoCreditControl;
Blog.argTypes = hidePhotoCreditControl;
Event.argTypes = hidePhotoCreditControl;
Lodging.argTypes = hidePhotoCreditControl;
MediaGallery.argTypes = hidePhotoCreditControl;
NavItem.argTypes = hidePhotoCreditControl;
Offer.argTypes = hidePhotoCreditControl;
Restaurant.argTypes = hidePhotoCreditControl;
Tour.argTypes = hidePhotoCreditControl;
Trail.argTypes = hidePhotoCreditControl;

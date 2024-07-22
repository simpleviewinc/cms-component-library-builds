import { Meta, StoryFn } from '@storybook/react';
import React from 'react';
import ImageTidbit, { ImageTidbitProps } from './ImageTidbit';
import * as testData from '../../utils/test-data';

type ImageTidbitStoryArgs = ImageTidbitProps & {
	width?: number;
};

export default {
	title: 'Widgets/ImageTidbit',
	component: ImageTidbit,
} as Meta<ImageTidbitStoryArgs>;

const Template: StoryFn<ImageTidbitStoryArgs> = (
	args: ImageTidbitStoryArgs,
) => {
	const { width = 600, ...rest } = args;

	return (
		<div
			style={{
				containerType: 'inline-size',
				maxWidth: `${width}px`,
			}}
		>
			<ImageTidbit {...rest} />
		</div>
	);
};

export const Default = Template.bind({});
Default.args = {
	data: testData.slide,
	listingsCategoryMap: testData.listingsCategoryMap,
	hidePhotoCredit: false,
	width: 600,
};

export const Attraction = Template.bind({});
Attraction.args = {
	data: {
		...testData.attraction,
		hasTripBuilder: true,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
	width: 600,
};

export const Blog = Template.bind({});
Blog.args = {
	data: testData.blog,
	listingsCategoryMap: testData.listingsCategoryMap,
	width: 600,
};

export const Event = Template.bind({});
Event.args = {
	data: {
		...testData.event,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
	width: 600,
};

export const Lodging = Template.bind({});
Lodging.args = {
	data: {
		...testData.accommodation,
		hasTripBuilder: true,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
	width: 600,
};

export const MediaGallery = Template.bind({});
MediaGallery.args = {
	data: testData.mediaGallery,
	listingsCategoryMap: testData.listingsCategoryMap,
	width: 600,
};

export const NavItem = Template.bind({});
NavItem.args = {
	data: testData.navItem,
	listingsCategoryMap: testData.listingsCategoryMap,
	width: 600,
};

export const Offer = Template.bind({});
Offer.args = {
	data: {
		...testData.offer,
		hasTripBuilder: true,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
	width: 600,
};

export const Restaurant = Template.bind({});
Restaurant.args = {
	data: {
		...testData.restaurant,
		hasTripBuilder: true,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
	width: 600,
};

export const Tour = Template.bind({});
Tour.args = {
	data: {
		...testData.tour,
		hasTripBuilder: true,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
};

export const Trail = Template.bind({});
Trail.args = {
	data: {
		...testData.trail,
		hasTripBuilder: true,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
	width: 600,
};

// Hide the `hidePhotoCredit` control from non-default variants
const addedControls = {
	hidePhotoCredit: {
		table: {
			disable: true,
		},
	},
	width: {
		control: {
			type: 'number',
			min: 300,
			max: 2000,
			step: 100,
		},
		description:
			'For Storybook testing only and is not a part of the line clamp compponent. Sets the max-width (px) of the parent container.',
	},
};

Default.argTypes = addedControls;
Attraction.argTypes = addedControls;
Blog.argTypes = addedControls;
Event.argTypes = addedControls;
Lodging.argTypes = addedControls;
MediaGallery.argTypes = addedControls;
NavItem.argTypes = addedControls;
Offer.argTypes = addedControls;
Restaurant.argTypes = addedControls;
Tour.argTypes = addedControls;
Trail.argTypes = addedControls;

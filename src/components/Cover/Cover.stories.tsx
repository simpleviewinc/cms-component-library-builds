import { Meta, StoryFn } from '@storybook/react';
import React from 'react';
import Cover, { CoverProps } from './Cover';
import * as testData from '../../utils/test-data';

export default {
	title: 'Widgets/Cover',
	component: Cover,
	argTypes: {
		width: {
			control: {
				type: 'number',
				min: 100,
				max: 2000,
				step: 50,
			},
			description:
				'For Storybook testing only and is not a part of the Icon Tile compponent. Sets the max-width (px) of the parent container.',
		},
	},
} as Meta<typeof Cover>;

type CoverStoryArgs = CoverProps & {
	width: number;
};

const Template: StoryFn<CoverStoryArgs> = (args: CoverStoryArgs) => {
	const { width, ...rest } = args;
	return (
		<div
			style={{
				marginTop: '2rem',
				containerType: 'inline-size',
				maxWidth: `${width}px`,
			}}
		>
			<Cover {...rest} />
		</div>
	);
};

export const Default = Template.bind({});
Default.args = {
	data: testData.slide,
	listingsCategoryMap: testData.listingsCategoryMap,
	hidePhotoCredit: true,
	hidePhotoCreditIcon: false,
	width: 580,
};

export const Attraction = Template.bind({});
Attraction.args = {
	data: {
		...testData.attraction,
		hasTripBuilder: true,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
	width: 580,
};

export const Blog = Template.bind({});
Blog.args = {
	data: testData.blog,
	listingsCategoryMap: testData.listingsCategoryMap,
	width: 580,
};

export const Event = Template.bind({});
Event.args = {
	data: {
		...testData.event,
		hasTripBuilder: true,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
	width: 580,
};

export const Lodging = Template.bind({});
Lodging.args = {
	data: {
		...testData.accommodation,
		hasTripBuilder: true,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
	width: 580,
};

export const MediaGallery = Template.bind({});
MediaGallery.args = {
	data: testData.mediaGallery,
	listingsCategoryMap: testData.listingsCategoryMap,
	width: 580,
};

export const NavItem = Template.bind({});
NavItem.args = {
	data: testData.navItem,
	listingsCategoryMap: testData.listingsCategoryMap,
	width: 580,
};

export const Offer = Template.bind({});
Offer.args = {
	data: {
		...testData.offer,
		hasTripBuilder: true,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
	width: 580,
};

export const Restaurant = Template.bind({});
Restaurant.args = {
	data: {
		...testData.restaurant,
		hasTripBuilder: true,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
	width: 580,
};

export const Tour = Template.bind({});
Tour.args = {
	data: {
		...testData.tour,
		hasTripBuilder: true,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
	width: 580,
};

export const Trail = Template.bind({});
Trail.args = {
	data: {
		...testData.trail,
		hasTripBuilder: true,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
	width: 580,
};

export const Video = Template.bind({});
Video.args = {
	data: testData.video,
	listingsCategoryMap: testData.listingsCategoryMap,
	width: 580,
};

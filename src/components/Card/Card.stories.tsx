import { Meta, StoryFn } from '@storybook/react';
import React from 'react';
import Card, { CardProps } from './Card';
import * as testData from '../../utils/test-data';

export default {
	title: 'Components/UI/Patterns/Card',
	component: Card,
} as Meta<typeof Card>;

const Template: StoryFn<typeof Card> = (args: CardProps) => {
	return (
		<div style={{ maxWidth: '345px', paddingBlock: '2rem' }}>
			<Card {...args} />
		</div>
	);
};

export const Lodging = Template.bind({});
Lodging.args = {
	data: {
		...testData.accommodation,
		hasTripBuilder: true,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
};

export const Restaurant = Template.bind({});
Restaurant.args = {
	data: {
		...testData.restaurant,
		hasTripBuilder: true,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
};

export const Event = Template.bind({});
Event.args = {
	data: {
		...testData.event,
		hasTripBuilder: true,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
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
};

export const Attraction = Template.bind({});
Attraction.args = {
	data: {
		...testData.attraction,
		hasTripBuilder: true,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
};

export const Blog = Template.bind({});
Blog.args = {
	data: testData.blog,
	listingsCategoryMap: testData.listingsCategoryMap,
};

export const Offer = Template.bind({});
Offer.args = {
	data: {
		...testData.offer,
		hasTripBuilder: true,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
};

export const MediaGallery = Template.bind({});
MediaGallery.args = {
	data: testData.mediaGallery,
	listingsCategoryMap: testData.listingsCategoryMap,
};

export const NavItem = Template.bind({});
NavItem.args = {
	data: testData.navItem,
	listingsCategoryMap: testData.listingsCategoryMap,
};

export const Sponsored = Template.bind({});
Sponsored.args = {
	data: {
		...testData.slide,
		isDTN: true,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
};

export const Default = Template.bind({});
Default.args = {
	data: testData.slide,
	listingsCategoryMap: testData.listingsCategoryMap,
	photoCredit: testData.slide.credit,
	hidePhotoCreditIcon: false,
};

export const Video = Template.bind({});
Video.args = {
	data: testData.video,
	listingsCategoryMap: testData.listingsCategoryMap,
};

import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import Card, { CardProps } from './Card';
import { LinkAsset } from '../Link';

export default {
	title: 'Card',
	component: Card,
} as ComponentMeta<typeof Card>;

const listingsCategoryMap = {
	accommodation: [0],
	restaurant: [1],
	attraction: [2],
	tour: [3],
};
const asset = {
	sources: [
		{
			imageUrl:
				'https://kylejorve.com/images/gallery/pendrakes-chamber/final/kyle-jorve_pendrakes-chamber-1920.jpg',
		},
	],
	defaultSource: {
		imageUrl: 'https://kylejorve.com/images/gallery/pendrakes-chamber/final/kyle-jorve_pendrakes-chamber-640.jpg'
	},
	credits: 'Kyle Jorve',
};
const link: LinkAsset = {
	url: '#',
};
const region = 'Tersing';
const location = 'Auerstel';
const categories = [
	{
		name: 'Stuff',
		id: 0,
	},
	{
		name: 'Things',
		id: 1,
	},
	{
		name: 'Other',
		id: 2,
	},
];
const description = `Yeah, but your scientists were so preoccupied with whether or not they could, they didn't stop to think if they should. Yeah, but John, if The Pirates of the Caribbean breaks down, the pirates don't eat the tourists.`;

const Template: ComponentStory<typeof Card> = (args: CardProps) => {
	return <Card {...args} />;
};

export const Accommodation = Template.bind({});
Accommodation.args = {
	data: {
		title: 'A Very Fancy Castle',
		asset,
		link,
		region,
		primaryCategory: {
			id: 0,
			name: 'Medieval Fantasy',
		},
		rating: 4.5,
		feedType: 'listings',
	},
	listingsCategoryMap,
};

export const Restaurant = Template.bind({});
Restaurant.args = {
	data: {
		title: 'A Very Tasty Restaurant',
		asset,
		link,
		region,
		primaryCategory: {
			id: 1,
			name: 'Edible',
		},
		rating: 2.5,
		feedType: 'listings',
	},
	listingsCategoryMap,
};

export const Event = Template.bind({});
Event.args = {
	data: {
		title: 'A Very Cool Event',
		asset,
		link,
		location,
		startDate: new Date('2023-02-01'),
		endDate: new Date('2023-05-02'),
		nextDate: new Date('2023-02-25'),
		feedType: 'events',
	},
	listingsCategoryMap,
};

export const Tour = Template.bind({});
Tour.args = {
	data: {
		title: 'A Very Fun Tour',
		asset,
		link,
		location,
		categories,
		timeRange: 3.5,
		rating: 3.5,
		feedType: 'listings',
	},
	listingsCategoryMap,
};

export const Trail = Template.bind({});
Trail.args = {
	data: {
		title: 'A Very Long Trail',
		asset,
		link,
		location,
		categories,
		distance: 5.5,
		difficulty: 'Difficult',
		feedType: 'trails',
	},
	listingsCategoryMap,
};

export const Attraction = Template.bind({});
Attraction.args = {
	data: {
		title: 'A Very Cool Attraction',
		asset,
		link,
		location,
		categories,
		rating: 4.5,
		feedType: 'listings',
	},
	listingsCategoryMap,
};

export const Blog = Template.bind({});
Blog.args = {
	data: {
		title: `You're going to want to read this`,
		asset,
		link,
		primaryCategory: {
			id: 6,
			name: 'Must Read',
		},
		publishDate: new Date('2023-02-02'),
		description,
		feedType: 'blogs',
	},
	listingsCategoryMap,
};

export const Offer = Template.bind({});
Offer.args = {
	data: {
		title: 'A Very Exclusive Offer',
		asset,
		link,
		location,
		startDate: new Date('2023-02-01'),
		endDate: new Date('2023-05-02'),
		feedType: 'offers',
	},
	listingsCategoryMap,
};

export const MediaGallery = Template.bind({});
MediaGallery.args = {
	data: {
		title: 'The Greatest Gallery',
		asset,
		link,
		description,
		feedType: 'mediagallery',
	},
	listingsCategoryMap,
};

export const NavItem = Template.bind({});
NavItem.args = {
	data: {
		title: 'A Nav Item',
		asset,
		link,
	},
	listingsCategoryMap,
};

export const Sponsored = Template.bind({});
Sponsored.args = {
	data: {
		title: 'A Very Tasty Restaurant',
		asset,
		link,
		region,
		primaryCategory: {
			id: 1,
			name: 'Edible',
		},
		rating: 2.5,
		feedType: 'listings',
		sponsored: true,
	},
	listingsCategoryMap,
};

export const Video = Template.bind({});
Video.args = {
	data: {
		title: 'A Video Slide',
		asset: {
			...asset,
			isVideo: true,
		},
		link,
		description,
	},
	listingsCategoryMap,
};

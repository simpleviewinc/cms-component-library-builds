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
		imageUrl:
			'https://kylejorve.com/images/gallery/pendrakes-chamber/final/kyle-jorve_pendrakes-chamber-640.jpg',
	},
	credits: 'Klyve Gorber',
};
const link: LinkAsset = {
	url: 'https://kylejorve.com',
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
const stars = `data:image/png;base64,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`;
const taRating =
	'https://www.tripadvisor.com/img/cdsi/img2/ratings/traveler/4.5-27218-5.svg';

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
		yelpRating: {
			image: stars,
			alt: '4.5 stars',
			url: 'https://kylejorve.com',
		},
		hasYelp: true,
		tripadvisorRating: {
			image: taRating,
			alt: '4.5 stars',
			url: 'https://kylejorve.com',
		},
		hasTripadvisor: true,
		feedType: 'listings',
		hasTripBuilder: true,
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
		yelpRating: {
			image: stars,
			alt: '4.5 stars',
			url: 'https://kylejorve.com',
		},
		hasYelp: true,
		tripadvisorRating: {
			image: taRating,
			alt: '4.5 stars',
			url: 'https://kylejorve.com',
		},
		hasTripadvisor: true,
		priceLevel: 3,
		feedType: 'listings',
		hasTripBuilder: true,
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
		hasTripBuilder: true,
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
		primaryCategory: {
			id: 3,
			name: 'tour',
		},
		timeRange: 3.5,
		yelpRating: {
			image: stars,
			alt: '4.5 stars',
			url: 'https://kylejorve.com',
		},
		hasYelp: true,
		tripadvisorRating: {
			image: taRating,
			alt: '4.5 stars',
			url: 'https://kylejorve.com',
		},
		hasTripadvisor: true,
		feedType: 'listings',
		hasTripBuilder: true,
	},
	listingsCategoryMap,
};

export const Trail = Template.bind({});
Trail.args = {
	data: {
		title: 'A Very Long Trail',
		asset,
		link,
		region,
		categories,
		distance: {
			distance: 5.5,
			units: 'Miles',
		},
		difficulty: 'hard',
		feedType: 'trails',
	},
	listingsCategoryMap,
};

export const Attraction = Template.bind({});
Attraction.args = {
	data: {
		title: 'A Very Attractive Attraction',
		asset,
		link,
		region,
		primaryCategory: {
			id: 2,
			name: 'attraction',
		},
		categories,
		yelpRating: {
			image: stars,
			alt: '4.5 stars',
			url: 'https://kylejorve.com',
		},
		hasYelp: true,
		tripadvisorRating: {
			image: taRating,
			alt: '4.5 stars',
			url: 'https://kylejorve.com',
		},
		hasTripadvisor: true,
		feedType: 'listings',
		hasTripBuilder: true,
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
		hasTripBuilder: true,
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
		feedType: 'nav',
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
		priceLevel: 3,
		primaryCategory: {
			id: 1,
			name: 'Edible',
		},
		yelpRating: {
			image: stars,
			alt: '4.5 stars',
			url: 'https://kylejorve.com',
		},
		hasYelp: true,
		tripadvisorRating: {
			image: taRating,
			alt: '4.5 stars',
			url: 'https://kylejorve.com',
		},
		hasTripadvisor: true,
		feedType: 'listings',
		sponsored: true,
		hasTripBuilder: true,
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
		feedType: 'slides',
	},
	listingsCategoryMap,
};

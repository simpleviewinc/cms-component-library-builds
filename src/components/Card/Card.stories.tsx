import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import Card, { CardProps } from './Card';
import * as testData from '../../utils/test-data';
import { throwTestError } from '../../lib/ErrorTestComponent';

export default {
	title: 'Components/UI/Patterns/Card',
	component: Card,
} as ComponentMeta<typeof Card>;

const Template: ComponentStory<typeof Card> = (args: CardProps) => {
	return (
		<div style={{ maxWidth: '345px' }}>
			<Card {...args} />
		</div>
	);
};

export const Accommodation = Template.bind({});
Accommodation.args = {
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
		...testData.restaurant,
		isDTN: true,
		hasTripBuilder: true,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
};

export const Slide = Template.bind({});
Slide.args = {
	data: testData.slide,
	listingsCategoryMap: testData.listingsCategoryMap,
};

export const Video = Template.bind({});
Video.args = {
	data: testData.video,
	listingsCategoryMap: testData.listingsCategoryMap,
};

export const ErrorBoundary: ComponentStory<typeof Card> = (args) => {
	return (
		<div style={{ maxWidth: '345px' }}>
			<Card {...args} onClick={throwTestError} />
			<p style={{ padding: '1rem 0' }}>Click the Card above to throw an error.</p>
		</div>
	);
};
ErrorBoundary.args = {
	data: testData.slide,
	listingsCategoryMap: testData.listingsCategoryMap,
};

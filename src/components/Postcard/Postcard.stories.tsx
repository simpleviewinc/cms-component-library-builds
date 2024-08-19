import { Meta, StoryFn } from '@storybook/react';
import React from 'react';
import Postcard, { PostcardProps } from './Postcard';
import { Panel, PanelColumn } from '../Panel';
import * as testData from '../../utils/test-data';
import { GenerateSourcesProps } from '../../hooks';

export default {
	title: 'Widgets/Postcard',
	component: Postcard,
} as Meta<typeof Postcard>;

const cloudinaryUrl =
	'https://assets.simpleviewinc.com/simpleview/image/upload/c_limit,h_250,q_75,w_300/v1/clients/base/2024_Simpleview_MKE_086__99ada467-2f7d-4424-bee0-5ec080a7e9b6.jpg';

testData.slide.asset.thumbnail = cloudinaryUrl;

const assetFormat: Omit<GenerateSourcesProps, 'asset'> = {
	defaultSize: {
		width: 120,
		aspect: 100 / 125,
	},
	sizes: [
		{
			minScreenWidth: '1024px',
			width: 400,
			aspect: 375 / 250,
		},
		{
			minScreenWidth: '600px',
			width: 250,
			aspect: 225 / 225,
		},
	],
	defaultFormat: 'jpg',
	formats: ['avif', 'webp', 'jpg'],
	gravity: { x: 1100, y: 600 },
};

// eslint-disable-next-line prefer-destructuring
const listingsCategoryMap = testData.listingsCategoryMap;

const Template: StoryFn<typeof Postcard> = (args: PostcardProps) => {
	return (
		<div
			style={
				{
					maxWidth: '1162px',
					containerType: 'inline-size',
				} as React.CSSProperties
			}
		>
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
	assetFormat,
};

export const Restaurant = Template.bind({});
Restaurant.args = {
	data: {
		...testData.restaurant,
		hasTripBuilder: true,
	},
	listingsCategoryMap,
	assetFormat,
};

export const Event = Template.bind({});
Event.args = {
	data: {
		...testData.event,
		hasTripBuilder: true,
	},
	listingsCategoryMap,
	assetFormat,
};

export const Tour = Template.bind({});
Tour.args = {
	data: {
		...testData.tour,
		hasTripBuilder: true,
	},
	listingsCategoryMap,
	assetFormat,
};

export const Trail = Template.bind({});
Trail.args = {
	data: testData.trail,
	listingsCategoryMap,
	assetFormat,
};

export const Attraction = Template.bind({});
Attraction.args = {
	data: {
		...testData.attraction,
		hasTripBuilder: true,
	},
	listingsCategoryMap,
	assetFormat,
};

export const Blog = Template.bind({});
Blog.args = {
	data: testData.blog,
	listingsCategoryMap,
	assetFormat,
};

export const Offer = Template.bind({});
Offer.args = {
	data: {
		...testData.offer,
		hasTripBuilder: true,
	},
	listingsCategoryMap,
	assetFormat,
};

export const MediaGallery = Template.bind({});
MediaGallery.args = {
	data: testData.mediaGallery,
	listingsCategoryMap,
	assetFormat,
};

export const NavItem = Template.bind({});
NavItem.args = {
	data: testData.navItem,
	listingsCategoryMap,
	assetFormat,
};

export const Slide = Template.bind({});
Slide.args = {
	data: testData.slide,
	listingsCategoryMap,
	assetFormat,
};

export const Video = Template.bind({});
Video.args = {
	data: testData.video,
	listingsCategoryMap,
	assetFormat,
};

export const TwoAcross: StoryFn<typeof Postcard> = (args) => {
	return (
		<Panel>
			<PanelColumn size={6}>
				<Postcard {...args} />
			</PanelColumn>
			<PanelColumn size={6}>
				<Postcard {...args} />
			</PanelColumn>
		</Panel>
	);
};
TwoAcross.args = {
	data: testData.slide,
	listingsCategoryMap,
};

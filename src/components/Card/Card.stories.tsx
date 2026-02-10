import { Meta, StoryFn } from '@storybook/react';
import React from 'react';
import Card, { CardProps } from './Card';
import * as testData from '../../utils/test-data';

export default {
	title: 'Widgets/Card',
	component: Card,
} as Meta<typeof Card>;

type CardPropsWithWidth = CardProps & {
	width: number;
};

const Template: StoryFn<CardPropsWithWidth> = (
	args: CardPropsWithWidth,
) => {
	const { width, ...rest } = args;

	return (
		<div
			style={{
				containerType: 'inline-size',
				maxWidth: `${width}px`,
			}}
		>
			<Card {...rest} />
			Change..
		</div>
	);
};
const widthControl = {
	width: {
		control: {
			type: 'number',
			min: 200,
			max: 2000,
			step: 100,
		},
		description:
			'For Storybook testing only and is not a part of the Card component. Sets the max-width (px) of the parent container.',
	},
};

export const Lodging = Template.bind({});
Lodging.args = {
	data: {
		...testData.accommodation,
		hasTripBuilder: true,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
	width: 400,
};
Lodging.argTypes = widthControl;

export const Restaurant = Template.bind({});
Restaurant.args = {
	data: {
		...testData.restaurant,
		hasTripBuilder: true,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
	width: 400,
};
Restaurant.argTypes = widthControl;

export const Event = Template.bind({});
Event.args = {
	data: {
		...testData.event,
		hasTripBuilder: true,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
	width: 400,
};
Event.argTypes = widthControl;

export const Tour = Template.bind({});
Tour.args = {
	data: {
		...testData.tour,
		hasTripBuilder: true,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
	width: 400,
};
Tour.argTypes = widthControl;

export const Trail = Template.bind({});
Trail.args = {
	data: {
		...testData.trail,
		hasTripBuilder: true,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
	width: 400,
};
Trail.argTypes = widthControl;

export const Attraction = Template.bind({});
Attraction.args = {
	data: {
		...testData.attraction,
		hasTripBuilder: true,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
	width: 400,
};
Attraction.argTypes = widthControl;

export const Blog = Template.bind({});
Blog.args = {
	data: testData.blog,
	listingsCategoryMap: testData.listingsCategoryMap,
	width: 400,
};
Blog.argTypes = widthControl;

export const Offer = Template.bind({});
Offer.args = {
	data: {
		...testData.offer,
		hasTripBuilder: true,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
	width: 400,
};
Offer.argTypes = widthControl;

export const MediaGallery = Template.bind({});
MediaGallery.args = {
	data: testData.mediaGallery,
	listingsCategoryMap: testData.listingsCategoryMap,
	width: 400,
};
MediaGallery.argTypes = widthControl;

export const NavItem = Template.bind({});
NavItem.args = {
	data: testData.navItem,
	listingsCategoryMap: testData.listingsCategoryMap,
	width: 400,
};
NavItem.argTypes = widthControl;

export const Sponsored = Template.bind({});
Sponsored.args = {
	data: {
		...testData.slide,
		isDTN: true,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
	width: 400,
};
Sponsored.argTypes = widthControl;

export const Default = Template.bind({});
Default.args = {
	data: testData.slide,
	listingsCategoryMap: testData.listingsCategoryMap,
	photoCredit: testData.slide.credit,
	hidePhotoCreditIcon: false,
	width: 400,
};
Default.argTypes = widthControl;

export const Video = Template.bind({});
Video.args = {
	data: testData.video,
	listingsCategoryMap: testData.listingsCategoryMap,
	width: 400,
};
Video.argTypes = widthControl;

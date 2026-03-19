import { Meta, StoryFn } from '@storybook/react-webpack5';
import React from 'react';
import Card, { cardComponentMap, CardProps } from './Card';
import * as testData from '../../utils/test-data';
import getComponentVariant from '../../stories/utils/getComponentVariant';
import getBestEventCategory from '../../stories/utils/getBestEventCategory';
import { componentArgFactory } from '../../utils/utils';
import { DataType } from '../../types/data-types';
import { createMediaFromAsset } from '../../stories/utils/createMediaFromAsset';

export default {
	title: 'Widgets/Card',
	component: Card,
	argTypes: {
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
	},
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

export const { createArgs } = componentArgFactory(
	cardComponentMap,
)<DataType>(
	({
		asset,
		recid,
		type: _type,
		link,
		title,
		isDTN,
		hasTripBuilder,
		...rest
	}) => {
		const common = {
			asset: createMediaFromAsset(asset),
			id: String(recid),
			link,
			title,
			sponsored: isDTN,
			hasTripBuilder,
		};

		return {
			default: {
				...common,
				description: rest.description,
				credit: rest.credit,
			},
			lodging: {
				...common,
				region: rest.region,
				rating: rest.rating,
				category: rest.subcats?.[0],
			},
			attraction: {
				...common,
				region: rest.region,
				rating: rest.rating,
				category: rest.subcats?.[0],
			},
			blog: {
				...common,
				teaser: rest.teaser,
				category: rest.cats?.[0],
			},
			event: {
				...common,
				category: getBestEventCategory(rest),
				venue: rest.venue,
				nextDate: rest.nextDate,
			},
			mediagallery: {
				...common,
				albumCount: rest.albumCount,
				description: rest.description,
			},
			navItem: common,
			offer: {
				...common,
				listing: rest.listings?.[0],
				startDate: rest.startDate,
				endDate: rest.endDate,
			},
			restaurant: {
				...common,
				category: rest.subcats?.[0],
				region: rest.region,
				rating: rest.rating,
				price: rest.price?.value,
			},
			tour: {
				...common,
				category: rest.subcats?.[0],
				region: rest.region,
				duration: rest.time_range,
			},
			trail: {
				...common,
				difficulty: rest.difficulty,
				region: rest.region,
				distance: rest.distance,
			},
		};
	},
	({ type, primary_cat: primaryCategory }) =>
		getComponentVariant({
			type,
			primaryCategory: primaryCategory?.id,
			listingsCategoryMap: testData.listingsCategoryMap,
		}),
);

export const Lodging = Template.bind({});
Lodging.args = {
	...createArgs(testData.lodging),
	hasTripBuilder: true,
	width: 400,
};

export const Restaurant = Template.bind({});
Restaurant.args = {
	...createArgs(testData.restaurant),
	hasTripBuilder: true,
	width: 400,
};

export const Event = Template.bind({});
Event.args = {
	...createArgs(testData.event),
	hasTripBuilder: true,
	width: 400,
};

export const Tour = Template.bind({});
Tour.args = {
	...createArgs(testData.tour),
	hasTripBuilder: true,
	width: 400,
};

export const Trail = Template.bind({});
Trail.args = {
	...createArgs(testData.trail),
	hasTripBuilder: true,
	width: 400,
};

export const Attraction = Template.bind({});
Attraction.args = {
	...createArgs(testData.attraction),
	hasTripBuilder: true,
	width: 400,
};

export const Blog = Template.bind({});
Blog.args = {
	...createArgs(testData.blog),
	width: 400,
};

export const Offer = Template.bind({});
Offer.args = {
	...createArgs(testData.offer),
	hasTripBuilder: true,
	width: 400,
};

export const MediaGallery = Template.bind({});
MediaGallery.args = {
	...createArgs(testData.mediaGallery),
	width: 400,
};

export const NavItem = Template.bind({});
NavItem.args = {
	...createArgs(testData.navItem),
	width: 400,
};

export const Sponsored = Template.bind({});
Sponsored.args = {
	...createArgs(testData.slide),
	sponsored: true,
	width: 400,
};

export const Default = Template.bind({});
Default.args = {
	...createArgs(testData.slide),
	hidePhotoCreditIcon: false,
	width: 400,
};

export const Video = Template.bind({});
Video.args = {
	...createArgs(testData.video),
	width: 400,
};

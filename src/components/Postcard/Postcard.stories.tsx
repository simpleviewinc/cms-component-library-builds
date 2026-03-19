import { Meta, StoryFn } from '@storybook/react-webpack5';
import React from 'react';
import Postcard, {
	postcardComponentMap,
	PostcardProps,
} from './Postcard';
import * as testData from '../../utils/test-data';
import { componentArgFactory } from '../../utils/utils';
import { DataType } from '../../types/data-types';
import getComponentVariant from '../../stories/utils/getComponentVariant';
import { createMediaFromAsset } from '../../stories/utils/createMediaFromAsset';

export default {
	title: 'Widgets/Postcard',
	component: Postcard,
} as Meta<typeof Postcard>;

const Template: StoryFn<typeof Postcard> = (args: PostcardProps) => {
	return (
		<div style={{ paddingTop: '1rem' }}>
			<Postcard {...args} />
		</div>
	);
};

export const { createArgs } = componentArgFactory(
	postcardComponentMap,
)<DataType>(
	({
		asset,
		recid,
		type: _type,
		link,
		title,
		isDTN,
		credit,
		hasTripBuilder,
		...rest
	}) => {
		const common = {
			asset: createMediaFromAsset(asset),
			id: String(recid),
			link,
			title,
			sponsored: isDTN,
			credit,
			hasTripBuilder,
			heading: 2,
		} as const;

		return {
			default: {
				...common,
				description: rest.description,
			},
			attraction: {
				...common,
				region: rest.region,
				rating: rest.rating,
				category: rest.subcats?.[0],
			},
			blog: {
				...common,
				category: rest.cats?.[0],
				teaser: rest.teaser,
			},
			event: {
				...common,
				category: rest.cat,
				venue: rest.venue,
				nextDate: rest.nextDate,
			},
			lodging: {
				...common,
				region: rest.region,
				rating: rest.rating,
				category: rest.subcats?.[0],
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
	({ type, primary_cat: primaryCategory }) => {
		const variant = getComponentVariant({
			type,
			primaryCategory: primaryCategory?.id,
			listingsCategoryMap: testData.listingsCategoryMap,
		});
		return variant === 'slide' ? 'default' : variant;
	},
);

export const Default = Template.bind({});
Default.args = {
	...createArgs(testData.slide),
};

export const Sponsored = Template.bind({});
Sponsored.args = {
	...createArgs(testData.slide),
	sponsored: true,
};

export const Attraction = Template.bind({});
Attraction.args = {
	...createArgs(testData.attraction),
	hasTripBuilder: true,
};

export const Blog = Template.bind({});
Blog.args = {
	...createArgs(testData.blog),
};

export const Event = Template.bind({});
Event.args = {
	...createArgs(testData.event),
	hasTripBuilder: true,
};

export const Lodging = Template.bind({});
Lodging.args = {
	...createArgs(testData.lodging),
	hasTripBuilder: true,
};

export const MediaGallery = Template.bind({});
MediaGallery.args = {
	...createArgs(testData.mediaGallery),
};

export const NavItem = Template.bind({});
NavItem.args = {
	...createArgs(testData.navItem),
};

export const Offer = Template.bind({});
Offer.args = {
	...createArgs(testData.offer),
	hasTripBuilder: true,
};

export const Restaurant = Template.bind({});
Restaurant.args = {
	...createArgs(testData.restaurant),
	hasTripBuilder: true,
};

export const Tour = Template.bind({});
Tour.args = {
	...createArgs(testData.tour),
	hasTripBuilder: true,
};

export const Trail = Template.bind({});
Trail.args = {
	...createArgs(testData.trail),
};

export const Video = Template.bind({});
Video.args = {
	...createArgs(testData.video),
};

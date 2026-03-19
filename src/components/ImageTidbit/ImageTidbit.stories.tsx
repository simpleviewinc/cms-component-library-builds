import { Meta, StoryFn } from '@storybook/react-webpack5';
import React from 'react';
import ImageTidbit, {
	imageTidbitComponentMap,
	ImageTidbitProps,
} from './ImageTidbit';
import * as testData from '../../utils/test-data';
import { componentArgFactory } from '../../utils/utils';
import { DataType } from '../../types/data-types';
import getComponentVariant from '../../stories/utils/getComponentVariant';
import getBestEventCategory from '../../stories/utils/getBestEventCategory';
import { createMediaFromAsset } from '../../stories/utils/createMediaFromAsset';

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

export const { createArgs } = componentArgFactory(
	imageTidbitComponentMap,
)<DataType>(
	({
		asset,
		recid,
		type: _type,
		link,
		title,
		nextDate,
		hasTripBuilder,
		...rest
	}) => {
		const common = {
			asset: createMediaFromAsset(asset),
			id: String(recid),
			link,
			title,
			nextDate,
			hasTripBuilder,
		};

		return {
			default: {
				...common,
				description: rest.description,
				credit: rest.credit,
			},
			attraction: {
				...common,
				region: rest.region,
				rating: rest.rating,
			},
			blog: {
				...common,
				teaser: rest.teaser,
			},
			event: {
				...common,
				category: getBestEventCategory(rest),
				venue: rest.venue,
			},
			lodging: {
				...common,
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
				rating: rest.rating,
				price: rest.price?.value,
			},
			tour: {
				...common,
				region: rest.region,
				duration: rest.time_range,
			},
			trail: {
				...common,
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

export const Default = Template.bind({});
Default.args = {
	...createArgs(testData.slide),
	hidePhotoCredit: false,
	width: 600,
};

export const Attraction = Template.bind({});
Attraction.args = {
	...createArgs(testData.attraction),
	hasTripBuilder: true,
	width: 600,
};

export const Blog = Template.bind({});
Blog.args = {
	...createArgs(testData.blog),
	width: 600,
};

export const Event = Template.bind({});
Event.args = {
	...createArgs(testData.event),
	hasTripBuilder: true,
	width: 600,
};

export const Lodging = Template.bind({});
Lodging.args = {
	...createArgs(testData.lodging),
	hasTripBuilder: true,
	width: 600,
};

export const MediaGallery = Template.bind({});
MediaGallery.args = {
	...createArgs(testData.mediaGallery),
	width: 600,
};

export const NavItem = Template.bind({});
NavItem.args = {
	...createArgs(testData.navItem),
	width: 600,
};

export const Offer = Template.bind({});
Offer.args = {
	...createArgs(testData.offer),
	hasTripBuilder: true,
	width: 600,
};

export const Restaurant = Template.bind({});
Restaurant.args = {
	...createArgs(testData.restaurant),
	hasTripBuilder: true,
	width: 600,
};

export const Tour = Template.bind({});
Tour.args = {
	...createArgs(testData.tour),
	hasTripBuilder: true,
};

export const Trail = Template.bind({});
Trail.args = {
	...createArgs(testData.trail),
	hasTripBuilder: true,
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
			type: 'number' as const,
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

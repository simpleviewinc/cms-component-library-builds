import { Meta, StoryFn } from '@storybook/react-webpack5';
import React from 'react';
import Tidbit, { tidbitComponentMap, TidbitProps } from './Tidbit';
import * as testData from '../../utils/test-data';
import { componentArgFactory } from '../../utils/utils';
import { DataType } from '../../types/data-types';
import getComponentVariant from '../../stories/utils/getComponentVariant';

type TidbitStoryArgs = TidbitProps & {
	width?: number;
};

export default {
	title: 'Widgets/Tidbit',
	component: Tidbit,
} as Meta<TidbitStoryArgs>;

const Template: StoryFn<TidbitStoryArgs> = (args: TidbitStoryArgs) => {
	const { width = 600, ...rest } = args;

	return (
		<div
			style={{
				containerType: 'inline-size',
				maxWidth: `${width}px`,
			}}
		>
			<Tidbit {...rest} />
		</div>
	);
};

export const { createArgs } = componentArgFactory(
	tidbitComponentMap,
)<DataType>(
	({
		recid,
		type: _type,
		link,
		title,
		description,
		teaser,
		...rest
	}) => {
		const common = {
			id: String(recid),
			link,
			title,
			description,
			teaser,
		};

		return {
			default: {
				...common,
				credit: rest.credit,
				subtitle: rest.subtitle,
			},
			lodging: {
				...common,
				rating: rest.rating,
				category: rest.subcats?.[0],
			},
			attraction: {
				...common,
				region: rest.region,
				rating: rest.rating,
			},
			blog: {
				...common,
				category: rest.cats?.[0],
			},
			event: {
				...common,
				startDate: rest.startDate,
				endDate: rest.endDate,
				venue: rest.venue,
			},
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
			},
			tour: {
				...common,
				duration: rest.time_range,
			},
			trail: {
				...common,
				difficulty: rest.difficulty,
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
	width: 600,
};

export const Attraction = Template.bind({});
Attraction.args = {
	...createArgs(testData.attraction),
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
	width: 600,
};

export const Lodging = Template.bind({});
Lodging.args = {
	...createArgs(testData.lodging),
	width: 600,
};

export const Offer = Template.bind({});
Offer.args = {
	...createArgs(testData.offer),
	width: 600,
};

export const Restaurant = Template.bind({});
Restaurant.args = {
	...createArgs(testData.restaurant),
	width: 600,
};

export const Tour = Template.bind({});
Tour.args = {
	...createArgs(testData.tour),
	width: 600,
};

export const Trail = Template.bind({});
Trail.args = {
	...createArgs(testData.trail),
	width: 600,
};

const widthControl = {
	width: {
		control: {
			type: 'number' as const,
			min: 200,
			max: 2000,
			step: 100,
		},
		description:
			'For Storybook testing only and is not a part of the Tidbit compponent. Sets the max-width (px) of the parent container.',
	},
};

Default.argTypes = widthControl;
Attraction.argTypes = widthControl;
Blog.argTypes = widthControl;
Event.argTypes = widthControl;
Lodging.argTypes = widthControl;
Offer.argTypes = widthControl;
Restaurant.argTypes = widthControl;
Tour.argTypes = widthControl;
Trail.argTypes = widthControl;

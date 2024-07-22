import { Meta, StoryFn } from '@storybook/react';
import React from 'react';
import Tidbit, { TidbitProps } from './Tidbit';
import * as testData from '../../utils/test-data';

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

export const Default = Template.bind({});
Default.args = {
	data: testData.slide,
	listingsCategoryMap: testData.listingsCategoryMap,
	width: 600,
};

export const Attraction = Template.bind({});
Attraction.args = {
	data: {
		...testData.attraction,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
	width: 600,
};

export const Blog = Template.bind({});
Blog.args = {
	data: testData.blog,
	listingsCategoryMap: testData.listingsCategoryMap,
	width: 600,
};

export const Event = Template.bind({});
Event.args = {
	data: {
		...testData.event,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
	width: 600,
};

export const Lodging = Template.bind({});
Lodging.args = {
	data: {
		...testData.accommodation,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
	width: 600,
};

export const Offer = Template.bind({});
Offer.args = {
	data: {
		...testData.offer,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
	width: 600,
};

export const Restaurant = Template.bind({});
Restaurant.args = {
	data: {
		...testData.restaurant,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
	width: 600,
};

export const Tour = Template.bind({});
Tour.args = {
	data: {
		...testData.tour,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
	width: 600,
};

export const Trail = Template.bind({});
Trail.args = {
	data: testData.trail,
	listingsCategoryMap: testData.listingsCategoryMap,
	width: 600,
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

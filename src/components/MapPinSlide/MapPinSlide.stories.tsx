import { Meta, StoryFn } from '@storybook/react';
import React from 'react';
import MapPinSlide, { MapPinSlideProps } from './MapPinSlide';
import listingData, {
	listingsCategoryMapping,
} from '../../utils/test-data/LEO/ListingTestData';

type MapPinSlideStoryArgs = MapPinSlideProps & {
	width?: number;
};

const widthControl = {
	width: {
		control: {
			type: 'number',
			min: 300,
			max: 1000,
			step: 50,
		},
		description:
			'For Storybook testing only and is not a part of the Map Pin Slide compponent. Sets the max-width (px) of the parent container.',
	},
};

export default {
	title: 'System Assets/Map Pin Slide',
	component: MapPinSlide,
} as Meta<MapPinSlideStoryArgs>;

const Template: StoryFn<MapPinSlideStoryArgs> = (
	args: MapPinSlideStoryArgs,
) => {
	const { width = 400, ...rest } = args;

	return (
		<div
			style={{
				containerType: 'inline-size',
				maxWidth: `${width}px`,
			}}
		>
			<MapPinSlide {...rest} />
		</div>
	);
};

export const Default = Template.bind({});
Default.args = {
	width: 400,
	data: listingData[0],
	listingsCategoryMap: listingsCategoryMapping,
	defaultContent: 'Meta Text',
};
Default.argTypes = widthControl;

export const Attraction = Template.bind({});
Attraction.args = {
	width: 400,
	data: listingData[0],
	listingsCategoryMap: listingsCategoryMapping,
};
Attraction.argTypes = widthControl;

export const Restaurant = Template.bind({});
Restaurant.args = {
	width: 400,
	data: listingData[2],
	listingsCategoryMap: listingsCategoryMapping,
};
Restaurant.argTypes = widthControl;

export const Lodging = Template.bind({});
Lodging.args = {
	width: 400,
	data: listingData[3],
	listingsCategoryMap: listingsCategoryMapping,
};
Lodging.argTypes = widthControl;

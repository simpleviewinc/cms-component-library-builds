import { Meta, StoryFn } from '@storybook/react';
import React from 'react';
import MapPinSlide, { MapPinSlideProps } from './MapPinSlide';
import listingData, {
	listingsCategoryMapping,
} from '../../utils/test-data/LEO/ListingTestData';

export default {
	title: 'System Assets/Map Pin Slide',
	component: MapPinSlide,
} as Meta<typeof MapPinSlide>;

const Template: StoryFn<typeof MapPinSlide> = (
	args: MapPinSlideProps,
) => {
	return <MapPinSlide {...args} />;
};

export const Default = Template.bind({});
Default.args = {
	data: listingData[1],
	listingsCategoryMap: listingsCategoryMapping,
	defaultContent: 'Meta Text',
};

export const Attraction = Template.bind({});
Attraction.args = {
	data: listingData[0],
	listingsCategoryMap: listingsCategoryMapping,
};

export const Restaurant = Template.bind({});
Restaurant.args = {
	data: listingData[2],
	listingsCategoryMap: listingsCategoryMapping,
};

export const Lodging = Template.bind({});
Lodging.args = {
	data: {
		...listingData[3],
		booking_full: undefined,
		booking_price_avg: undefined,
	},
	listingsCategoryMap: listingsCategoryMapping,
};

export const BookDirect = Template.bind({});
BookDirect.args = {
	data: listingData[3],
	listingsCategoryMap: listingsCategoryMapping,
};

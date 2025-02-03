import { Meta, StoryFn } from '@storybook/react';
import React from 'react';
import LEODetail, { LEODetailProps } from './LEODetail';
import listingData, {
	listingsCategoryMapping,
} from '../../utils/test-data/LEO/ListingTestData';
import eventData from '../../utils/test-data/LEO/EventTestData';
import offerData from '../../utils/test-data/LEO/OfferTestData';

export default {
	title: 'Widgets/LEO Detail',
	component: LEODetail,
	parameters: {
		layout: 'fullscreen',
	}
} as Meta<typeof LEODetail>;

const Template: StoryFn<typeof LEODetail> = (args: LEODetailProps) => {
	return (
		<LEODetail
			{...args}
		/>
	);
};

export const Attraction = Template.bind({});
Attraction.args = {
	data: listingData[0],
	listingsCategoryMap: listingsCategoryMapping,
};

export const Lodging = Template.bind({});
Lodging.args = {
	data: listingData[3],
	listingsCategoryMap: listingsCategoryMapping,
};

export const BookDirect = Template.bind({});
BookDirect.args = {
	data: listingData[4],
	listingsCategoryMap: listingsCategoryMapping,
};

export const Restaurant = Template.bind({});
Restaurant.args = {
	data: listingData[2],
	listingsCategoryMap: listingsCategoryMapping,
};

export const Event = Template.bind({});
Event.args = {
	data: eventData[0],
	listingsCategoryMap: listingsCategoryMapping,
};

export const Tour = Template.bind({});
Tour.args = {
	data: listingData[1],
	listingsCategoryMap: listingsCategoryMapping,
};

export const Offer = Template.bind({});
Offer.args = {
	data: offerData[0],
	listingsCategoryMap: listingsCategoryMapping,
};
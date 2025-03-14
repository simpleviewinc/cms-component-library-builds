import { Meta, StoryFn } from '@storybook/react';
import React from 'react';
import LEODetail, { LEODetailProps } from './LEODetail';
import {
	listingsDetailCategoryMap,
	attractionDetailTestData,
	lodgingDetailTestData,
	restaurantDetailTestData,
	tourDetailTestData,
} from '../../utils/test-data/LEO/detail/ListingDetailTestData';
import { eventDetailTestData } from '../../utils/test-data/LEO/detail/EventDetailTestData';
import { offerDetailTestData } from '../../utils/test-data/LEO/detail/OfferDetailTestData';
import { listingsCategoryMap } from '../../utils/test-data';

export default {
	title: 'Widgets/LEO Detail',
	component: LEODetail,
	parameters: {
		layout: 'fullscreen',
	},
} as Meta<typeof LEODetail>;

const Template: StoryFn<typeof LEODetail> = (args: LEODetailProps) => {
	return <LEODetail {...args} />;
};

export const Attraction = Template.bind({});
Attraction.args = {
	data: attractionDetailTestData,
	listingsCategoryMap: listingsDetailCategoryMap,
	nonLEOListingCategoryMap: listingsCategoryMap,
};

export const Lodging = Template.bind({});
Lodging.args = {
	data: lodgingDetailTestData,
	listingsCategoryMap: listingsDetailCategoryMap,
	nonLEOListingCategoryMap: listingsCategoryMap,
};

export const BookDirect = Template.bind({});
BookDirect.args = {
	data: lodgingDetailTestData,
	listingsCategoryMap: listingsDetailCategoryMap,
};

export const Restaurant = Template.bind({});
Restaurant.args = {
	data: restaurantDetailTestData,
	listingsCategoryMap: listingsDetailCategoryMap,
	nonLEOListingCategoryMap: listingsCategoryMap,
};

export const Event = Template.bind({});
Event.args = {
	data: eventDetailTestData,
	listingsCategoryMap: listingsDetailCategoryMap,
};

export const Tour = Template.bind({});
Tour.args = {
	data: tourDetailTestData,
	listingsCategoryMap: listingsDetailCategoryMap,
};

export const Offer = Template.bind({});
Offer.args = {
	data: offerDetailTestData,
	listingsCategoryMap: listingsDetailCategoryMap,
};

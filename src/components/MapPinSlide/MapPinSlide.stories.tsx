import { Meta, StoryFn } from '@storybook/react-webpack5';
import React from 'react';
import MapPinSlide, { MapPinSlideProps } from './MapPinSlide';
import listingData from '../../utils/test-data/LEO/ListingTestData';
import createImageFromLeoMedia from '../../stories/utils/createImageFromLeoMedia';

export default {
	title: 'System Assets/Map Pin Slide',
	component: MapPinSlide,
} as Meta<typeof MapPinSlide>;

const Template: StoryFn<typeof MapPinSlide> = (
	args: MapPinSlideProps,
) => {
	return <MapPinSlide {...args} />;
};

const generateSourcesParams = {
	sizes: [],
	defaultSize: {
		width: 75,
		aspect: 1,
	},
};

export const Default = Template.bind({});
Default.args = {
	asset:
		listingData[0]?.media?.[0] &&
		createImageFromLeoMedia(
			listingData[0].media[0],
			generateSourcesParams,
		),
	title: listingData[0].title,
	subtitle: 'Meta Text',
	rating:
		listingData[0].tripadvisor?.taurl &&
		listingData[0].tripadvisor?.rating &&
		listingData[0].tripadvisor?.ratingimage
			? {
					rating: listingData[0].tripadvisor?.rating,
					link: listingData[0].tripadvisor?.taurl,
					image: listingData[0].tripadvisor?.ratingimage,
			  }
			: undefined,
};

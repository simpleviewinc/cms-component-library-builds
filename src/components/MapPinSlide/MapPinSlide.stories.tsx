import { Meta, StoryFn } from '@storybook/react';
import React from 'react';
import MapPinSlide, { MapPinSlideProps } from './MapPinSlide';
import * as testData from '../../utils/test-data';

export default {
	title: 'System Assets/Map Pin Slide',
	component: MapPinSlide,
} as Meta<typeof MapPinSlide>;

const Template: StoryFn<typeof MapPinSlide> = (
	args: MapPinSlideProps,
) => {
	return (
		<div style={{ marginTop: '2rem' }}>
			<MapPinSlide {...args} />
		</div>
	);
};

export const Default = Template.bind({});
Default.args = {
	data: testData.slide,
	listingsCategoryMap: testData.listingsCategoryMap,
	defaultContent: 'Meta Text',
};

export const Attraction = Template.bind({});
Attraction.args = {
	data: {
		...testData.attraction,
		hasTripBuilder: true,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
};

export const Lodging = Template.bind({});
Lodging.args = {
	data: {
		...testData.accommodation,
		hasTripBuilder: true,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
};

export const BookDirect = Template.bind({});
BookDirect.args = {
	data: {
		...testData.bookDirect,
		hasTripBuilder: true,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
};

export const Restaurant = Template.bind({});
Restaurant.args = {
	data: {
		...testData.restaurant,
		hasTripBuilder: true,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
};

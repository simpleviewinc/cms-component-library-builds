import { Meta, StoryFn } from '@storybook/react';
import React, { useState } from 'react';
import LEOSlide, { LEOSlideProps } from './LEOSlide';
import listingData, {
	listingsCategoryMapping,
} from '../../utils/test-data/LEO/ListingTestData';
import eventData from '../../utils/test-data/LEO/EventTestData';
import offerData from '../../utils/test-data/LEO/OfferTestData';
import { GenerateSourcesProps } from '../../hooks';

export default {
	title: 'Widgets/LEO Slide',
	component: LEOSlide,
} as Meta<typeof LEOSlide>;

const Template: StoryFn<typeof LEOSlide> = (args: LEOSlideProps) => {
	return (
		<div style={{ maxWidth: '787px' }}>
			<LEOSlide {...args} />
		</div>
	);
};

const assetFormat: Omit<GenerateSourcesProps, 'asset'> = {
	defaultSize: {
		width: 768,
		aspect: 332 / 230,
	},
	sizes: [
		{
			minScreenWidth: '1024px',
			width: 2160,
			aspect: 332 / 230,
		},
		{
			minScreenWidth: '768px',
			width: 1024,
			aspect: 332 / 230,
		},
	],
	defaultFormat: 'jpg',
	formats: ['avif', 'webp', 'jpg'],
	gravity: { x: 1100, y: 600 },
};

export const Attraction = Template.bind({});
Attraction.args = {
	data: listingData[0],
	assetFormat,
	hasTripBuilder: true,
	listingsCategoryMap: listingsCategoryMapping,
};

export const Lodging = Template.bind({});
Lodging.args = {
	data: listingData[3],
	assetFormat,
	hasTripBuilder: true,
	listingsCategoryMap: listingsCategoryMapping,
};

export const Restaurant = Template.bind({});
Restaurant.args = {
	data: listingData[2],
	assetFormat,
	hasTripBuilder: true,
	listingsCategoryMap: listingsCategoryMapping,
};

export const Event = Template.bind({});
Event.args = {
	data: eventData[0],
	assetFormat,
	hasTripBuilder: true,
	listingsCategoryMap: listingsCategoryMapping,
	ticketUpgradesUrl: 'https://www.simpleviewinc.com/',
};

export const Tour = Template.bind({});
Tour.args = {
	data: listingData[1],
	assetFormat,
	hasTripBuilder: true,
	listingsCategoryMap: listingsCategoryMapping,
};

export const Offer = Template.bind({});

delete offerData[0].mediatype;
delete offerData[0].mediaurl;
delete offerData[0].mediaid;

Offer.args = {
	data: offerData[0],
	assetFormat,
	hasTripBuilder: true,
	listingsCategoryMap: listingsCategoryMapping,
};

// export const BookDirect = Template.bind({});
// BookDirect.args = {
// 	data: {
// 		...testData.accommodation,
// 	},
// 	hasTripBuilder: true,
// 	listingsCategoryMap: listingsCategoryMapping,
// 	imageAspectRatio: [332, 242],
// };

// export const Viator = Template.bind({});
// Viator.args = {
// 	data: {
// 		...testData.tour,
// 	},
// 	hasTripBuilder: true,
// 	listingsCategoryMap: listingsCategoryMapping,
// 	imageAspectRatio: [332, 225],
// };

const MapTemplate: StoryFn<typeof LEOSlide> = (args: LEOSlideProps) => {
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const { pageLayoutType, onMapButtonClickHandler, ...restArgs } = {
		...args,
	};
	const [slideId, setSlideId] = useState<string>('');
	return (
		<div style={{ maxWidth: '787px' }}>
			<LEOSlide
				pageLayoutType={pageLayoutType}
				onMapButtonClickHandler={setSlideId}
				{...restArgs}
			/>
			{pageLayoutType === 'map' && slideId !== '' && (
				<p>Map Slide ID: {slideId}</p>
			)}
		</div>
	);
};

export const Map = MapTemplate.bind({});
Map.args = {
	data: listingData[0],
	assetFormat,
	hasTripBuilder: true,
	listingsCategoryMap: listingsCategoryMapping,
	pageLayoutType: 'map',
};

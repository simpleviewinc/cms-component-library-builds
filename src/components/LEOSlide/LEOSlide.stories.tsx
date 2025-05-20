import { Meta, StoryFn } from '@storybook/react';
import React, { useState } from 'react';
import LEOSlide, { LEOSlideProps } from './LEOSlide';
import listingData, {
	listingsCategoryMapping,
} from '../../utils/test-data/LEO/ListingTestData';
import eventData from '../../utils/test-data/LEO/EventTestData';
import offerData from '../../utils/test-data/LEO/OfferTestData';
import { GenerateSourcesProps } from '../../hooks';
import { POI } from '../Map/types';

export default {
	title: 'Widgets/LEO Slide',
	component: LEOSlide,
	argTypes: {
		width: {
			control: {
				type: 'number',
				min: 100,
				max: 2000,
				step: 10,
			},
			description:
				'For Storybook testing only and is not a part of the Icon Tile compponent. Sets the max-width (px) of the parent container.',
		},
	},
} as Meta<typeof LEOSlide>;

type LEOSlideStoryArgs = LEOSlideProps & {
	width?: number;
};

const Template: StoryFn<LEOSlideStoryArgs> = (
	args: LEOSlideStoryArgs,
) => {
	const { width = 850, ...rest } = args;
	return (
		<div style={{ maxWidth: `${width}px` }}>
			<LEOSlide {...rest} />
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
	width: 850,
};

export const Lodging = Template.bind({});
Lodging.args = {
	data: listingData[3],
	assetFormat,
	hasTripBuilder: true,
	listingsCategoryMap: listingsCategoryMapping,
	width: 850,
};

export const BookDirect = Template.bind({});
BookDirect.args = {
	data: listingData[4],
	assetFormat,
	hasTripBuilder: true,
	listingsCategoryMap: listingsCategoryMapping,
	numberOfDeals: 4,
	pageLayoutType: 'map',
	width: 850,
};

export const Restaurant = Template.bind({});
Restaurant.args = {
	data: listingData[2],
	assetFormat,
	hasTripBuilder: true,
	listingsCategoryMap: listingsCategoryMapping,
	width: 850,
};

export const Event = Template.bind({});
Event.args = {
	data: eventData[0],
	assetFormat,
	hasTripBuilder: true,
	listingsCategoryMap: listingsCategoryMapping,
	ticketUpgradesUrl: 'https://www.simpleviewinc.com/',
	width: 850,
};

export const Tour = Template.bind({});
Tour.args = {
	data: listingData[1],
	assetFormat,
	hasTripBuilder: true,
	listingsCategoryMap: listingsCategoryMapping,
	width: 850,
};

export const Offer = Template.bind({});
Offer.args = {
	data: offerData[0],
	assetFormat,
	hasTripBuilder: true,
	listingsCategoryMap: listingsCategoryMapping,
	width: 850,
};

// export const Viator = Template.bind({});
// Viator.args = {
// 	data: {
// 		...testData.tour,
// 	},
// 	hasTripBuilder: true,
// 	listingsCategoryMap: listingsCategoryMapping,
// 	imageAspectRatio: [332, 225],
// };

const MapTemplate: StoryFn<LEOSlideStoryArgs> = (
	args: LEOSlideStoryArgs,
) => {
	const {
		width,
		pageLayoutType,
		// eslint-disable-next-line @typescript-eslint/no-unused-vars
		onMapButtonClickHandler,
		...restArgs
	} = {
		...args,
	};
	const [slideId, setSlideId] = useState<POI['recid']>('');
	return (
		<div style={{ maxWidth: `${width}px` }}>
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
	width: 850,
};

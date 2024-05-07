import { Meta, StoryFn } from '@storybook/react';
import React, { useState } from 'react';
import LEOSlide, { LEOSlideProps } from './LEOSlide';
import * as testData from '../../utils/test-data';

const asset = [
	{
		sources: [
			{
				imageUrl:
					'https://images.unsplash.com/photo-1707343848723-bd87dea7b118?q=80&w=1920&auto=format&fit=crop',
			},
		],
		defaultSource: {
			imageUrl:
				'https://images.unsplash.com/photo-1707343848723-bd87dea7b118?q=80&w=375&auto=format&fit=crop',
		},
		altText: 'alt text 1',
		id: '1',
	},
	{
		sources: [
			{
				imageUrl:
					'https://images.unsplash.com/photo-1611601184963-9d1de9b79ff3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2970&q=80',
			},
		],
		defaultSource: {
			imageUrl:
				'https://images.unsplash.com/photo-1611601184963-9d1de9b79ff3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2970&q=80',
		},
		altText: 'alt text 2',
		id: '2',
	},
	{
		sources: [
			{
				imageUrl:
					'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2970&q=80',
			},
		],
		defaultSource: {
			imageUrl:
				'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2970&q=80',
		},
		altText: 'alt text 3',
		id: '3',
	},
];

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

export const Attraction = Template.bind({});
Attraction.args = {
	data: {
		...testData.attraction,
		media: asset,
		hasTripBuilder: true,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
};

export const Accommodation = Template.bind({});
Accommodation.args = {
	data: {
		...testData.accommodation,
		media: asset,
		hasTripBuilder: true,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
};

export const Restaurant = Template.bind({});
Restaurant.args = {
	data: {
		...testData.restaurant,
		media: asset,
		hasTripBuilder: true,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
};

export const Event = Template.bind({});
Event.args = {
	data: {
		...testData.event,
		media: asset,
		hasTripBuilder: true,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
};

export const Tour = Template.bind({});
Tour.args = {
	data: {
		...testData.tour,
		media: asset,
		hasTripBuilder: true,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
};

export const Trail = Template.bind({});
Trail.args = {
	data: {
		...testData.trail,
		media: asset,
		hasTripBuilder: true,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
};

export const Offer = Template.bind({});
Offer.args = {
	data: {
		...testData.offer,
		media: asset,
		hasTripBuilder: true,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
};

// export const BookDirect = Template.bind({});
// BookDirect.args = {
// 	data: {
// 		...testData.accommodation,
// 		media: asset,
// 		hasTripBuilder: true,
// 	},
// 	listingsCategoryMap: testData.listingsCategoryMap,
// 	imageAspectRatio: [332, 242],
// };

// export const Viator = Template.bind({});
// Viator.args = {
// 	data: {
// 		...testData.tour,
// 		media: asset,
// 		hasTripBuilder: true,
// 	},
// 	listingsCategoryMap: testData.listingsCategoryMap,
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
	data: {
		...testData.attraction,
		media: asset,
		hasTripBuilder: true,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
	pageLayoutType: 'map',
};

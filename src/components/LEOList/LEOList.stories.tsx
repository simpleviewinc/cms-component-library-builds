import React, { useState } from 'react';
import { Meta, StoryFn } from '@storybook/react';
import LEOList, { type LEOListProps } from './LEOList';
import Map from '../Map';
import listingData, {
	listingsCategoryMapping,
} from '../../utils/test-data/LEO/ListingTestData';
import LEOSlide from '../LEOSlide';
import { GenerateSourcesProps } from '../../hooks/useCloudinaryAsset';
import { FilterBarProps } from '../FilterBar';
import { PaginatedSlidesProps } from '../PaginatedSlides';
import { POI } from '../Map/types';

export default {
	title: 'Modules/LEO List',
	component: LEOList,
} as Meta<typeof LEOList>;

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

export const Demo: StoryFn<typeof LEOList> = (args: LEOListProps) => {
	const [isMapVisible, setIsMapVisible] = useState(false);
	const [selectedPOI, setSelectedPOI] = useState<
		POI['recid'] | undefined
	>();

	return (
		<div style={{ marginBlockEnd: 48 }}>
			<LEOList
				{...args}
				isMapVisible={isMapVisible}
				setIsMapVisible={setIsMapVisible}
				map={
					<Map
						selectedPOI={selectedPOI}
						setSelectedPOI={setSelectedPOI}
						pois={listingData.map((datum) => ({
							poi: datum,
						}))}
						listingsCategoryMap={listingsCategoryMapping}
					/>
				}
				sponsoredResults={
					<>
						{[...Array(3)].map((_, i) => (
							<LEOSlide
								// eslint-disable-next-line react/no-array-index-key
								key={i}
								data={listingData[3]}
								assetFormat={assetFormat}
								hasTripBuilder
								onMapButtonClickHandler={setSelectedPOI}
								onMapButtonClickCallback={() =>
									setIsMapVisible(true)
								}
								pageLayoutType='map'
								listingsCategoryMap={
									listingsCategoryMapping
								}
							/>
						))}
					</>
				}
				results={
					<>
						{[...Array(9)].map((_, i) => (
							<LEOSlide
								// eslint-disable-next-line react/no-array-index-key
								key={i}
								data={listingData[3]}
								assetFormat={assetFormat}
								hasTripBuilder
								onMapButtonClickHandler={setSelectedPOI}
								onMapButtonClickCallback={() =>
									setIsMapVisible(true)
								}
								pageLayoutType='map'
								listingsCategoryMap={
									listingsCategoryMapping
								}
							/>
						))}
					</>
				}
			/>
		</div>
	);
};
Demo.parameters = {
	layout: 'fullscreen',
};
Demo.args = {
	showMap: true,
	filterBarArgs: {
		resultCount: 182,
		pageType: 'listings',
		selectedFilters: [],
		useBookDirect: false,
	} as FilterBarProps,
	paginatedSlidesArgs: {
		currentPage: 1,
		totalPages: 21,
	} as PaginatedSlidesProps,
	filters: [
		{
			uiControl: 'location',
			title: 'Location',
			distance: {
				label: 'Distance',
				labelHidden: true,
				name: 'distance',
				options: [
					{
						label: 'Any Distance',
						value: 'any',
					},
					{
						label: '5 Miles',
						value: '5',
					},
					{
						label: '10 Miles',
						value: '10',
					},
				],
			},
			address: {
				label: 'Address',
				labelHidden: true,
				name: 'address',
				placeholder: 'Address...',
			},
			value: {
				distance: 'any',
				address: '',
			},
		},
		{
			uiControl: 'checkbox',
			title: 'Amenities',
			variant: 'lg',
			value: [
				{
					label: 'Pet Friendly',
					name: 'pet-friendly',
					value: false,
				},
				{
					label: 'Free Parking',
					name: 'free-parking',
					value: false,
				},
				{
					label: 'Free Breakfast',
					name: 'free-breakfast',
					value: false,
				},
				{
					label: 'Wifi',
					name: 'wifi',
					value: false,
				},
				{
					label: 'Pool',
					name: 'pool',
					value: false,
				},
				{
					label: 'Shuttle Service',
					name: 'shuttle-service',
					value: false,
				},
				{
					label: 'Fitness Center',
					name: 'fitness-center',
					value: false,
				},
				{
					label: 'EV Charger',
					name: 'ev-charger',
					value: false,
				},
			],
		},
		{
			uiControl: 'checkbox',
			title: 'Region',
			variant: 'lg',
			value: [
				{
					label: 'Downtown',
					name: 'downtown',
					value: false,
				},
				{
					label: 'Eastside',
					name: 'eastside',
					value: false,
				},
				{
					label: 'University',
					name: 'university',
					value: false,
				},
				{
					label: 'Catalina',
					name: 'catalina',
					value: false,
				},
				{
					label: 'Oro Valley',
					name: 'oro-valley',
					value: false,
				},
				{
					label: 'Central',
					name: 'central',
					value: false,
				},
			],
		},
		{
			uiControl: 'checkbox',
			title: 'Category',
			variant: 'lg',
			value: [
				{
					label: 'Hotel',
					name: 'hotel',
					value: false,
				},
				{
					label: 'Resort & Spa',
					name: 'resort-spa',
					value: false,
				},
				{
					label: 'Casino',
					name: 'casino',
					value: false,
				},
				{
					label: 'Motel',
					name: 'motel',
					value: false,
				},
				{
					label: 'Vacation Rental',
					name: 'vacation-rental',
					value: false,
				},
			],
		},
	],
};

const Template: StoryFn<typeof LEOList> = (args: LEOListProps) => {
	return (
		<div style={{ marginBlockEnd: 48 }}>
			<LEOList {...args} />
		</div>
	);
};

export const Lodging = Template.bind({});
Lodging.parameters = {
	layout: 'fullscreen',
};
Lodging.args = {
	showMap: true,
	map: (
		<Map
			pois={listingData.map((datum) => ({
				poi: datum,
			}))}
			listingsCategoryMap={listingsCategoryMapping}
		/>
	),
	filterBarArgs: {
		resultCount: 182,
		pageType: 'listings',
		selectedFilters: [],
		useBookDirect: false,
	} as FilterBarProps,
	paginatedSlidesArgs: {
		currentPage: 1,
		totalPages: 21,
	} as PaginatedSlidesProps,
	sponsoredResults: (
		<>
			{[...Array(3)].map((_, i) => (
				<LEOSlide
					// eslint-disable-next-line react/no-array-index-key
					key={i}
					data={listingData[3]}
					assetFormat={assetFormat}
					hasTripBuilder
					listingsCategoryMap={listingsCategoryMapping}
				/>
			))}
		</>
	),
	results: (
		<>
			{[...Array(9)].map((_, i) => (
				<LEOSlide
					// eslint-disable-next-line react/no-array-index-key
					key={i}
					data={listingData[3]}
					assetFormat={assetFormat}
					hasTripBuilder
					listingsCategoryMap={listingsCategoryMapping}
				/>
			))}
		</>
	),
	filters: [
		{
			uiControl: 'location',
			title: 'Location',
			distance: {
				label: 'Distance',
				labelHidden: true,
				name: 'distance',
				options: [
					{
						label: 'Any Distance',
						value: 'any',
					},
					{
						label: '5 Miles',
						value: '5',
					},
					{
						label: '10 Miles',
						value: '10',
					},
				],
			},
			address: {
				label: 'Address',
				labelHidden: true,
				name: 'address',
				placeholder: 'Address...',
			},
			value: {
				distance: 'any',
				address: '',
			},
		},
		{
			uiControl: 'checkbox',
			title: 'Amenities',
			variant: 'lg',
			value: [
				{
					label: 'Pet Friendly',
					name: 'pet-friendly',
					value: false,
				},
				{
					label: 'Free Parking',
					name: 'free-parking',
					value: false,
				},
				{
					label: 'Free Breakfast',
					name: 'free-breakfast',
					value: false,
				},
				{
					label: 'Wifi',
					name: 'wifi',
					value: false,
				},
				{
					label: 'Pool',
					name: 'pool',
					value: false,
				},
				{
					label: 'Shuttle Service',
					name: 'shuttle-service',
					value: false,
				},
				{
					label: 'Fitness Center',
					name: 'fitness-center',
					value: false,
				},
				{
					label: 'EV Charger',
					name: 'ev-charger',
					value: false,
				},
			],
		},
		{
			uiControl: 'checkbox',
			title: 'Region',
			variant: 'lg',
			value: [
				{
					label: 'Downtown',
					name: 'downtown',
					value: false,
				},
				{
					label: 'Eastside',
					name: 'eastside',
					value: false,
				},
				{
					label: 'University',
					name: 'university',
					value: false,
				},
				{
					label: 'Catalina',
					name: 'catalina',
					value: false,
				},
				{
					label: 'Oro Valley',
					name: 'oro-valley',
					value: false,
				},
				{
					label: 'Central',
					name: 'central',
					value: false,
				},
			],
		},
		{
			uiControl: 'checkbox',
			title: 'Category',
			variant: 'lg',
			value: [
				{
					label: 'Hotel',
					name: 'hotel',
					value: false,
				},
				{
					label: 'Resort & Spa',
					name: 'resort-spa',
					value: false,
				},
				{
					label: 'Casino',
					name: 'casino',
					value: false,
				},
				{
					label: 'Motel',
					name: 'motel',
					value: false,
				},
				{
					label: 'Vacation Rental',
					name: 'vacation-rental',
					value: false,
				},
			],
		},
	],
};

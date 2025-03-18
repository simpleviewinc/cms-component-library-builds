import React, { useState } from 'react';
import { Meta, StoryFn } from '@storybook/react';
import LEOList, { type LEOListProps } from './LEOList';
import Map from '../Map';
import listingData, {
	listingsCategoryMapping,
} from '../../utils/test-data/LEO/ListingTestData';
import LEOSlide from '../LEOSlide';
import { GenerateSourcesProps } from '../../hooks/useCloudinaryAsset';
import { FilterBarProps, FiltersTypes } from '../FilterBar';
import { PaginatedSlidesProps } from '../PaginatedSlides';
import { POI } from '../Map/types';
import { LEOFilter } from '../LEOFilters';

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

export const BookDirect: StoryFn<typeof LEOList> = (
	args: LEOListProps,
) => {
	const [startDate, setStartDate] = useState('2025-01-01T00:00:00');
	const [endDate, setEndDate] = useState('2025-01-01T00:00:00');
	const [currentPage, setCurrentPage] = useState(1);
	const [isMapVisible, setIsMapVisible] = useState(false);
	const [selectedPOI, setSelectedPOI] = useState<
		POI['recid'] | undefined
	>();
	const [selectedFilters, setSelectedFilters] = useState<
		FiltersTypes[] | []
	>([]);
	const [filters, setFilters] = useState<LEOFilter[]>([
		{
			uiControl: 'search',
			title: 'Search',
			placeholder: 'Search...',
			label: 'Search',
			labelHidden: true,
			name: 'search',
			value: '',
		},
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
			id: 'price',
			uiControl: 'slider',
			title: 'Price',
			label: 'Price',
			showLabel: false,
			startName: 'start',
			endName: 'end',
			showInputs: true,
			prefix: '$',
			minInputText: 'Min Price',
			maxInputText: 'Max Price',
			value: {
				startingValue: 0,
				endingValue: 100,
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
	]);

	React.useEffect(() => {
		filters.forEach((filter, idx) => {
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			const onChange = (value: any) => {
				setSelectedFilters((prev) => {
					const newSelectedFilters = [...prev].filter(
						({ id }) => id !== String(idx),
					);
					if (value) {
						newSelectedFilters.push({
							id: String(idx),
							label: filter.title,
						});
					}
					return newSelectedFilters;
				});
				setFilters((prev) => {
					const newFilters = [...prev];
					newFilters[idx].value = value;
					return newFilters;
				});
			};

			if (filter.uiControl !== 'custom') {
				// eslint-disable-next-line no-param-reassign
				filter.onChange = onChange;
			}
		});

		setFilters(filters);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	return (
		<div style={{ marginBlockEnd: 48 }}>
			<LEOList
				{...args}
				filters={filters}
				isMapVisible={isMapVisible}
				setIsMapVisible={setIsMapVisible}
				filterBarArgs={
					{
						resultCount: 182,
						pageType: 'listings',
						selectedFilters,
						setSelectedFilters,
						useBookDirect: true,
						startDate,
						setStartDate,
						endDate,
						setEndDate,
					} as FilterBarProps
				}
				paginatedSlidesArgs={
					{
						currentPage,
						totalPages: 21,
						onPageChange: (page) => setCurrentPage(page),
					} as PaginatedSlidesProps
				}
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
								data={listingData[4]}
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
								data={listingData[4]}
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
BookDirect.parameters = {
	layout: 'fullscreen',
};
BookDirect.argTypes = {
	filters: {
		control: {
			disable: true,
		},
	},
	sponsoredResults: {
		control: {
			disable: true,
		},
	},
	results: {
		control: {
			disable: true,
		},
	},
	map: {
		control: {
			disable: true,
		},
	},
	filterBarArgs: {
		control: {
			disable: true,
		},
	},
	paginatedSlidesArgs: {
		control: {
			disable: true,
		},
	},
	onFiltersClear: {
		control: {
			disable: true,
		},
	},
	isMapVisible: {
		control: {
			disable: true,
		},
	},
	setIsMapVisible: {
		control: {
			disable: true,
		},
	},
};
BookDirect.args = {
	showMap: true,
};

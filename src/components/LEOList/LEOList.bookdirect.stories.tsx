import React, { useState, useEffect } from 'react';
import { Meta, StoryFn } from '@storybook/react';
import type { SelectedFiltersTypes } from '../FilterBar/FilterBarDefault';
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
import { LEOFilter } from '../LEOFilters';
import clearFilters from '../LEOFilters/lib/clearFilters';
import removeFilter from '../LEOFilters/lib/removeFilter';
import triggerChangeEvent from './lib/triggerFilterChange';
import getSelectedFilters from './lib/getSelectedFilters';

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

export const BookDirect: StoryFn<typeof LEOList> = ({
	filters,
	showMap,
	...args
}: LEOListProps) => {
	const [currentPage, setCurrentPage] = useState(1);
	const [isMapVisible, setIsMapVisible] = useState(false);
	const [selectedPOI, setSelectedPOI] = useState<
		POI['recid'] | undefined
	>();

	const [filterState, setFilterState] = useState<LEOFilter[]>([]);
	const [selectedFilters, setSelectedFilters] = useState<
		SelectedFiltersTypes[]
	>([]);

	useEffect(() => {
		const updatedSelectedFilters = getSelectedFilters(filterState);
		setSelectedFilters(updatedSelectedFilters);
	}, [filterState]);

	useEffect(() => {
		if (filters) {
			filters.forEach((filter, idx) => {
				// eslint-disable-next-line @typescript-eslint/no-explicit-any
				const onChange = (value: any[]) => {
					setFilterState((prev) => {
						const newFilters = [...prev];
						if (Array.isArray(newFilters[idx].value)) {
							const newValueArray = newFilters[
								idx
								// eslint-disable-next-line @typescript-eslint/no-explicit-any
							].value.map((item: any, index: any) => {
								return {
									...item,
									value: value[index].value,
								};
							});
							newFilters[idx].value = [...newValueArray];
						} else {
							newFilters[idx].value = value;
						}
						return newFilters;
					});
				};

				if (filter.uiControl !== 'custom') {
					// eslint-disable-next-line no-param-reassign
					filter.onChange = onChange;
				}
			});

			setFilterState([...filters]);
		}
	}, [filters]);

	const handleFiltersClear = () => {
		const afterClearedFilters = clearFilters(filterState);
		const finalFilters = afterClearedFilters[0];
		const affectedIds: [] = afterClearedFilters[1];

		setFilterState(finalFilters);
		affectedIds.forEach((affectedId) => {
			triggerChangeEvent(affectedId);
		});
	};

	const handleFilterRemove = (id: string, subid?: string) => {
		const afterRemovedFilters = removeFilter(
			filterState,
			id,
			subid,
		);
		const finalFilters = afterRemovedFilters[0];
		const affectedId = afterRemovedFilters[1];
		if (Array.isArray(affectedId)) {
			affectedId.forEach((affectedIds) => {
				triggerChangeEvent(affectedIds);
			});
		}

		setFilterState(finalFilters);
		triggerChangeEvent(affectedId);
	};

	return (
		<div style={{ marginBlockEnd: 48 }}>
			<LEOList
				{...args}
				filters={filterState}
				showMap={showMap}
				isMapVisible={isMapVisible}
				setIsMapVisible={setIsMapVisible}
				filterBarArgs={
					{
						resultCount: 182,
						pageType: 'listings',
						selectedFilters,
						filters: filterState,
						onFiltersClear: handleFiltersClear,
						onFilterRemove: (id, subid) =>
							handleFilterRemove(id, subid),
						useBookDirect: true,
					} as FilterBarProps
				}
				onFiltersClear={handleFiltersClear}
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
								pageLayoutType={
									showMap ? 'map' : 'default'
								}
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
								pageLayoutType={
									showMap ? 'map' : 'default'
								}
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
	filters: [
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
			uiControl: 'guestdropdown',
			title: 'Stay Details',
			hideTitle: true,
			value: {
				startDate: '2024-01-04T00:00:00-07:00',
				endDate: '2024-01-10T00:00:00-07:00',
				guestCount: 2,
			},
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
			min: 0,
			max: 100,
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

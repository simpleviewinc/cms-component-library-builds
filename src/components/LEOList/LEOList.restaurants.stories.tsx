import React, { useState, useEffect } from 'react';
import { Meta, StoryFn } from '@storybook/react';
import LEOList, { type LEOListProps } from './LEOList';
import type { SelectedFiltersTypes } from '../FilterBar/FilterBarDefault';
import type { FilterBarProps } from '../FilterBar';
import Map from '../Map';
import listingData, {
	listingsCategoryMapping,
} from '../../utils/test-data/LEO/ListingTestData';
import LEOSlide from '../LEOSlide';
import { GenerateSourcesProps } from '../../hooks/useCloudinaryAsset';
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

export const Restaurants: StoryFn<typeof LEOList> = ({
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

		requestAnimationFrame(() => {
			setFilterState(finalFilters);
			affectedIds.forEach((affectedId) => {
				triggerChangeEvent(affectedId);
			});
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

		setFilterState(finalFilters);
		if (Array.isArray(affectedId)) {
			affectedId.forEach((affectedIds) => {
				triggerChangeEvent(affectedIds);
			});
		} else {
			triggerChangeEvent(affectedId);
		}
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
						useBookDirect: false,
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
								data={listingData[2]}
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
								data={listingData[2]}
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
Restaurants.parameters = {
	layout: 'fullscreen',
};
Restaurants.argTypes = {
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
Restaurants.args = {
	showMap: true,
	filters: [
		{
			uiControl: 'search',
			title: 'Search',
			placeholder: 'Search...',
			label: 'Filter listings by search',
			labelHidden: true,
			name: 'search',
			value: '',
			hideTitle: true,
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
			uiControl: 'checkbox',
			title: 'Category',
			variant: 'lg',
			value: [
				{
					label: 'American',
					name: 'american',
					value: false,
				},
				{
					label: 'Italian',
					name: 'italian',
					value: false,
				},
				{
					label: 'Mexican',
					name: 'mexican',
					value: false,
				},
				{
					label: 'Latin American',
					name: 'latin-american',
					value: false,
				},
				{
					label: 'Peruvian',
					name: 'peruvian',
					value: false,
				},
				{
					label: 'Pizza',
					name: 'pizza',
					value: false,
				},
				{
					label: 'Thai',
					name: 'thai',
					value: false,
				},
				{
					label: 'Chinese',
					name: 'chinese',
					value: false,
				},
				{
					label: 'Steakhouse',
					name: 'steakhouse',
					value: false,
				},
				{
					label: 'Korean',
					name: 'korean',
					value: false,
				},
			],
		},
		{
			uiControl: 'checkbox',
			title: 'Amenities',
			variant: 'lg',
			value: [
				{
					label: 'Outdoor Seating',
					name: 'outdoor-seating',
					value: false,
				},
				{
					label: 'Takeout',
					name: 'takout',
					value: false,
				},
				{
					label: 'Delivery',
					name: 'delivery',
					value: false,
				},
				{
					label: 'Private Dining',
					name: 'private-dining',
					value: false,
				},
				{
					label: 'Brunch',
					name: 'brunch',
					value: false,
				},
				{
					label: 'Breakfast',
					name: 'breakfast',
					value: false,
				},
				{
					label: 'Lunch',
					name: 'lunch',
					value: false,
				},
				{
					label: 'Dinner',
					name: 'dinner',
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
			uiControl: 'pricescale',
			title: 'Price',
			variant: 'lg',
			value: [],
		},
	],
};

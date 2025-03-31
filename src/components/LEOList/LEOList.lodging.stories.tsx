import React, { useState, useEffect } from 'react';
import { Meta, StoryFn } from '@storybook/react';
import type { SelectedFiltersTypes } from '../FilterBar/FilterBarDefault';
import LEOList, { type LEOListProps } from './LEOList';
import listingData, {
	listingsCategoryMapping,
} from '../../utils/test-data/LEO/ListingTestData';
import Map from '../Map';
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

export const Lodging: StoryFn<typeof LEOList> = (
	{ filters, ...args }: LEOListProps,
) => {
	const [currentPage, setCurrentPage] = useState(1);
	const [isMapVisible, setIsMapVisible] = useState(false);
	const [selectedPOI, setSelectedPOI] = useState<
		POI['recid'] | undefined
	>();

	const [filterState, setFilterState] = useState<LEOFilter[]>([]);
	const [selectedFilters, setSelectedFilters] =
		useState <SelectedFiltersTypes[]>([]);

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
		const affectedIds:[] = afterClearedFilters[1];

		setFilterState(finalFilters);
		affectedIds.forEach((affectedId) => {
			triggerChangeEvent(affectedId);
		});
	};

	const handleFilterRemove = (id:string, subid?:string) => {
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
Lodging.parameters = {
	layout: 'fullscreen',
};
Lodging.argTypes = {
	// filters: {
	// 	control: {
	// 		disable: true,
	// 	},
	// },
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
Lodging.args = {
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
			uiControl: 'toggle',
			title: 'Toggle',
			label: 'Toggle',
			name: 'toggle',
			value: false,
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
			title: 'Amenities',
			variant: 'lg',
			value: [
				{
					label: 'Pet Friendly',
					name: 'pet-friendly',
					value: true,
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
		{
			uiControl: 'text',
			title: 'Text',
			placeholder: 'Text...',
			label: 'Text',
			labelHidden: true,
			name: 'text',
			value: '',
		},
		{
			uiControl: 'textarea',
			title: 'Textarea',
			placeholder: 'Textarea...',
			label: 'Textarea',
			labelHidden: true,
			name: 'textarea',
			value: '',
		},
		{
			uiControl: 'select',
			title: 'Select',
			label: 'Select',
			labelHidden: true,
			placeholder: 'Select...',
			isClearable: true,
			name: 'select',
			options: [
				{
					label: 'Option 1',
					value: '1',
				},
				{
					label: 'Option 2',
					value: '2',
				},
				{
					label: 'Option 3',
					value: '3',
				},
			],
			value: '',
		},
		{
			id: 'slider',
			uiControl: 'slider',
			title: 'Slider',
			label: 'Slider',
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
			max: 100,
			min: 0
		},
		{
			uiControl: 'checkbox',
			title: 'Checkbox',
			variant: 'lg',
			value: [
				{
					label: 'Checkbox 1',
					name: 'checkbox-1',
					value: false,
				},
				{
					label: 'Checkbox 2',
					name: 'checkbox-2',
					value: false,
				},
				{
					label: 'Checkbox 3',
					name: 'checkbox-3',
					value: false,
				},
				{
					label: 'Checkbox 4',
					name: 'checkbox-4',
					value: false,
				},
			],
		},
		{
			uiControl: 'radio',
			title: 'Radio',
			sizeVariant: 'lg',
			variant: 'default',
			groupName: 'radio-group',
			value: [
				{
					label: 'Radio 1',
					name: 'radio-1',
					value: false,
				},
				{
					label: 'Radio 2',
					name: 'radio-2',
					value: false,
				},
				{
					label: 'Radio 3',
					name: 'radio-3',
					value: false,
				},
				{
					label: 'Radio 4',
					name: 'radio-4',
					value: false,
				},
			],
		},
		{
			uiControl: 'radio',
			title: 'Radio as Buttons',
			sizeVariant: 'lg',
			variant: 'button',
			groupName: 'radio-group-buttons',
			clearable: true,
			value: [
				{
					label: 'Today',
					name: 'radio-today',
					value: false,
				},
				{
					label: 'Tomorrow',
					name: 'radio-tomorrow',
					value: false,
				},
				{
					label: 'This Weekend',
					name: 'radio-weekend',
					value: false,
				},
				{
					label: 'This Week',
					name: 'radio-week',
					value: false,
				},
				{
					label: 'This Month',
					name: 'radio-month',
					value: false,
					disabled: true,
				},
			],
		},
		{
			uiControl: 'daterange',
			title: 'Date Range',
			value: {
				startDate: '2024-01-04T00:00:00-07:00',
				endDate: '2024-01-10T00:00:00-07:00',
			},
		},
	],
};

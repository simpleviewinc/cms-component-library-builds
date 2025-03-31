import React, { useState, useEffect } from 'react';
import { Meta, StoryFn } from '@storybook/react';
import LEOList, { type LEOListProps } from './LEOList';
import type { SelectedFiltersTypes } from '../FilterBar/FilterBarDefault';
import { listingsCategoryMapping } from '../../utils/test-data/LEO/ListingTestData';
import eventData from '../../utils/test-data/LEO/EventTestData';
import LEOSlide from '../LEOSlide';
import { GenerateSourcesProps } from '../../hooks/useCloudinaryAsset';
import { FilterBarProps } from '../FilterBar';
import { PaginatedSlidesProps } from '../PaginatedSlides';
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

export const Events: StoryFn<typeof LEOList> = ({
	filters,
	...args
}: LEOListProps) => {
	const [currentPage, setCurrentPage] = useState(1);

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
				showMap={false}
				filters={filterState}
				filterBarArgs={
					{
						resultCount: 182,
						pageType: 'events',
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
				results={
					<>
						{[...Array(9)].map((_, i) => (
							<LEOSlide
								// eslint-disable-next-line react/no-array-index-key
								key={i}
								data={eventData[0]}
								assetFormat={assetFormat}
								hasTripBuilder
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
Events.parameters = {
	layout: 'fullscreen',
};
Events.args = {
	filters: [
		{
			uiControl: 'search',
			title: 'Search',
			placeholder: 'Search...',
			label: 'Filter events by search',
			labelHidden: true,
			name: 'search',
			value: '',
			hideTitle: true,
		},
		{
			uiControl: 'search',
			title: 'Search',
			placeholder: 'Search...',
			label: 'Search',
			hideTitle: true,
			labelHidden: true,
			name: 'search',
			value: '',
		},
		{
			uiControl: 'radio',
			title: 'Date Presets',
			hideTitle: true,
			sizeVariant: 'lg',
			variant: 'button',
			groupName: 'date-presets',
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
		{
			uiControl: 'checkbox',
			title: 'Category',
			variant: 'lg',
			value: [
				{
					label: 'Music',
					name: 'music',
					value: false,
				},
				{
					label: 'Family Friendly',
					name: 'family-friendly',
					value: false,
				},
				{
					label: 'Theater',
					name: 'theater',
					value: false,
				},
				{
					label: 'Food & Dining',
					name: 'food-dining',
					value: false,
				},
				{
					label: 'Sports',
					name: 'sports',
					value: false,
				},
				{
					label: 'Farmers Market',
					name: 'farmers-market',
					value: false,
				},
				{
					label: 'Comedy',
					name: 'comedy',
					value: false,
				},
			],
		},
	],
};
Events.argTypes = {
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
	showMap: {
		control: {
			disable: true,
		},
	},
};

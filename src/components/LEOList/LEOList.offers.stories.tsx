import React, { useState, useEffect } from 'react';
import { Meta, StoryFn } from '@storybook/react';
import LEOList, { type LEOListProps } from './LEOList';
import type { SelectedFiltersTypes } from '../FilterBar/FilterBarDefault';
import { listingsCategoryMapping } from '../../utils/test-data/LEO/ListingTestData';
import offerData from '../../utils/test-data/LEO/OfferTestData';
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

export const Offers: StoryFn<typeof LEOList> = ({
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
						pageType: 'offers',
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
								data={offerData[0]}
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
Offers.parameters = {
	layout: 'fullscreen',
};
Offers.args = {
	filters: [
		{
			uiControl: 'search',
			title: 'Search',
			placeholder: 'Search...',
			label: 'Filter offers by search',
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
			uiControl: 'checkbox',
			title: 'Category',
			variant: 'lg',
			value: [
				{
					label: 'Dining',
					name: 'dining',
					value: false,
				},
				{
					label: 'Outdoors',
					name: 'outdoors',
					value: false,
				},
				{
					label: 'Bus',
					name: 'bus',
					value: false,
				},
				{
					label: 'Family Friendly',
					name: 'family-friendly',
					value: false,
				},
				{
					label: 'Scavenger Hunt',
					name: 'scavenger-hunt',
					value: false,
				},
				{
					label: 'Car Tours',
					name: 'car-tours',
					value: false,
				},
				{
					label: 'Sightseeing',
					name: 'sightseeing',
					value: false,
				},
				{
					label: 'Cultural',
					name: 'cultural',
					value: false,
				},
			]
		}
	]
};
Offers.argTypes = {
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
	showMap: {
		control: {
			disable: true,
		},
	},
};

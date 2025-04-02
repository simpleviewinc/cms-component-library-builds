import React, { useState, useEffect } from 'react';
import { Meta, StoryFn } from '@storybook/react';
import type { SelectedFiltersTypes } from './FilterBarDefault';
import type { LEOFilter } from '../LEOFilters';
import FilterBar, { type FilterBarProps } from './FilterBar';
import getSelectedFilters from '../LEOList/lib/getSelectedFilters';
import removeFilter from '../LEOFilters/lib/removeFilter';

export default {
	title: 'UI Controls/LEO/Filter Bar',
	component: FilterBar,
	parameters: {
		layout: 'fullscreen',
	},
	argTypes: {
		width: {
			control: {
				type: 'number',
				min: 100,
				max: 2000,
				step: 50,
			},
			description:
				'For Storybook testing only and is not a part of the Filter Bar component. Sets the max-width (px) of the parent container.',
		},
		selectedFilters: {
			control: {
				disable: true,
			},
		},
	},
} as Meta<typeof FilterBar>;

type FilterBarStoryArgs = Omit<
	FilterBarProps,
	'selectedFilters' | 'onFiltersClear' | 'onFilterRemove'
> & {
	width?: number;
};

const clearedFilters = [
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
		label: 'Onsite Parking',
		name: 'toggle',
		value: false,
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
];

const Template: StoryFn<FilterBarStoryArgs> = ({
	filters,
	startDate: startDateArg,
	endDate: endDateArg,
	width,
	...args
}: FilterBarStoryArgs) => {
	const [startDate, setStartDate] = useState<string | undefined>(
		startDateArg ? new Date(startDateArg).toISOString() : undefined,
	);
	const [endDate, setEndDate] = useState<string | undefined>(
		endDateArg ? new Date(endDateArg).toISOString() : undefined,
	);

	const [filterState, setFilterState] = useState<LEOFilter[]>([]);
	const [selectedFilters, setSelectedFilters] = useState<
		SelectedFiltersTypes[]
	>([]);

	useEffect(() => {
		setStartDate(
			startDateArg
				? new Date(startDateArg).toISOString()
				: undefined,
		);
	}, [startDateArg]);

	useEffect(() => {
		setEndDate(
			endDateArg ? new Date(endDateArg).toISOString() : undefined,
		);
	}, [endDateArg]);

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
		setFilterState(clearedFilters);
	};

	const handleFilterRemove = (id: string, subid?: string) => {
		const afterRemovedFilters = removeFilter(
			filterState,
			id,
			subid,
		);
		const finalFilters = afterRemovedFilters[0];

		setFilterState(finalFilters);
	};

	return (
		<div style={{ maxWidth: width ? `${width}px` : '100%' }}>
			<FilterBar
				{...args}
				selectedFilters={selectedFilters}
				onFilterRemove={(id, subid) =>
					handleFilterRemove(id, subid)
				}
				onFiltersClear={handleFiltersClear}
				filters={filterState}
				startDate={startDate}
				endDate={endDate}
				setStartDate={setStartDate}
				setEndDate={setEndDate}
			/>
		</div>
	);
};

export const Default = Template.bind({});
Default.args = {
	pageType: 'listings',
	resultCount: 4,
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
			label: 'Onsite Parking',
			name: 'toggle',
			value: true,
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
					value: true,
				},
				{
					label: 'Free Breakfast',
					name: 'free-breakfast',
					value: true,
				},
				{
					label: 'Wifi',
					name: 'wifi',
					value: true,
				},
				{
					label: 'Pool',
					name: 'pool',
					value: true,
				},
				{
					label: 'Shuttle Service',
					name: 'shuttle-service',
					value: true,
				},
				{
					label: 'Fitness Center',
					name: 'fitness-center',
					value: true,
				},
				{
					label: 'EV Charger',
					name: 'ev-charger',
					value: true,
				},
			],
		},
	],
};

export const BookDirect = Template.bind({});
BookDirect.args = {
	resultCount: 4,
	useBookDirect: true,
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
			label: 'Onsite Parking',
			name: 'toggle',
			value: true,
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
					value: true,
				},
				{
					label: 'Free Breakfast',
					name: 'free-breakfast',
					value: true,
				},
				{
					label: 'Wifi',
					name: 'wifi',
					value: true,
				},
				{
					label: 'Pool',
					name: 'pool',
					value: true,
				},
				{
					label: 'Shuttle Service',
					name: 'shuttle-service',
					value: true,
				},
				{
					label: 'Fitness Center',
					name: 'fitness-center',
					value: true,
				},
				{
					label: 'EV Charger',
					name: 'ev-charger',
					value: true,
				},
			],
		},
	],
	startDate: new Date().toISOString(),
	endDate: new Date().toISOString(),
	width: 886,
};

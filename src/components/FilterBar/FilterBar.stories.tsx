import React, { useState, useEffect } from 'react';
import { Meta, StoryFn } from '@storybook/react';
import FilterBar, { type FilterBarProps } from './FilterBar';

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
				'For Storybook testing only and is not a part of the Icon Tile compponent. Sets the max-width (px) of the parent container.',
		},
	},
} as Meta<typeof FilterBar>;

type FilterBarStoryArgs = FilterBarProps & {
	width?: number;
};

const Template: StoryFn<FilterBarStoryArgs> = (
	args: FilterBarStoryArgs,
) => {
	const {
		selectedFilters,
		// eslint-disable-next-line @typescript-eslint/no-unused-vars
		setSelectedFilters,
		startDate: startDateArg,
		endDate: endDateArg,
		width,
		...restArgs
	} = {
		...args,
	};
	const [startDate, setStartDate] = useState<string | undefined>(
		startDateArg ? new Date(startDateArg).toISOString() : undefined,
	);
	const [endDate, setEndDate] = useState<string | undefined>(
		endDateArg ? new Date(endDateArg).toISOString() : undefined,
	);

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
	const [selectedSBFilters, setSelectedSBFilters] =
		useState(selectedFilters);

	return (
		<div style={{ maxWidth: width ? `${width}px` : '100%' }}>
			<FilterBar
				selectedFilters={selectedSBFilters}
				setSelectedFilters={setSelectedSBFilters}
				startDate={startDate}
				endDate={endDate}
				setStartDate={setStartDate}
				setEndDate={setEndDate}
				{...restArgs}
			/>
		</div>
	);
};

export const Default = Template.bind({});
Default.args = {
	pageType: 'listings',
	resultCount: 4,
	selectedFilters: [
		{ id: 'pet-friendly', label: 'Pet Friendly' },
		{ id: 'pool', label: 'Pool' },
		{ id: 'free-breakfast', label: 'Free Breakfast' },
		{ id: 'free-parking', label: 'Free Parking' },
		{ id: 'resort-and-spa', label: 'Resort & Spa' },
		{ id: 'catalina', label: 'Catalina' },
		{ id: 'coffee', label: 'Coffee' },
		{ id: 'golf-nearby', label: 'Golf Nearby' },
		{ id: 'fitness-center', label: 'Fitness Center' },
		{ id: 'spa', label: 'Spa' },
		{ id: 'free-wifi', label: 'Free Wifi' },
		{ id: 'laundry-service', label: 'Laundry Service' },
	],
	startDate: new Date().toISOString(),
	endDate: new Date().toISOString(),
};

Default.argTypes = {
	setSelectedFilters: {
		control: 'function',
	},
};

export const BookDirect = Template.bind({});
BookDirect.args = {
	pageType: 'listings',
	resultCount: 4,
	useBookDirect: true,
	selectedFilters: [
		{ id: 'pet-friendly', label: 'Pet Friendly' },
		{ id: 'pool', label: 'Pool' },
		{ id: 'free-breakfast', label: 'Free Breakfast' },
		{ id: 'free-parking', label: 'Free Parking' },
		{ id: 'resort-and-spa', label: 'Resort & Spa' },
		{ id: 'catalina', label: 'Catalina' },
		{ id: 'coffee', label: 'Coffee' },
		{ id: 'golf-nearby', label: 'Golf Nearby' },
		{ id: 'fitness-center', label: 'Fitness Center' },
		{ id: 'spa', label: 'Spa' },
		{ id: 'free-wifi', label: 'Free Wifi' },
		{ id: 'laundry-service', label: 'Laundry Service' },
	],
	startDate: new Date().toISOString(),
	endDate: new Date().toISOString(),
	width: 886,
};

BookDirect.argTypes = {
	setSelectedFilters: {
		control: 'function',
	},
};

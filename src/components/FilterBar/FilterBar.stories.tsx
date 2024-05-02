import React, { useState } from 'react';
import { Meta, StoryFn } from '@storybook/react';
import FilterBar, { type FilterBarProps } from './FilterBar';

export default {
	title: 'UI Controls/LEO/Filter Bar',
	component: FilterBar,
} as Meta<typeof FilterBar>;

const Template: StoryFn<typeof FilterBar> = (args: FilterBarProps) => {
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const { selectedFilters, setSelectedFilters, ...restArgs } = {
		...args,
	};
	const [selectedSBFilters, setSelectedSBFilters] =
		useState(selectedFilters);

	return (
		<div style={{ maxWidth: '886px' }}>
			<FilterBar
				selectedFilters={selectedSBFilters}
				setSelectedFilters={setSelectedSBFilters}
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
};

Default.argTypes = {
	setSelectedFilters: {
		control: 'function',
	},
};

import React, { useState } from 'react';
import { Meta, StoryFn } from '@storybook/react';
import FilterBar, { type FilterBarProps } from './FilterBar';
import InputToggle from '../InputToggle';

export default {
	title: 'UI Controls/LEO/Filter Bar',
	component: FilterBar,
} as Meta<typeof FilterBar>;

const Template: StoryFn<typeof FilterBar> = (args: FilterBarProps) => {
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const { selectedFilters, setSelectedFilters, ...restArgs } = { ...args };
	const [selectedSBFilters, setSelectedSBFilters] = useState(selectedFilters);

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
		{ id: 'free-parking', label: 'Free Parking' },
		{ id: 'free-wifi', label: 'Free Wifi' },
		{ id: 'kid-friendly', label: 'Kid Friendly' }
	],
	children: (
		<>
			<InputToggle
				key='input-key-1'
				id='input-id-1'
				label='Pet Friendly'
				name='input-toggle-name-1'
			/>
			<InputToggle
				key='input-key-2'
				id='input-id-2'
				label='Free Parking'
				name='input-toggle-name-2'
			/>
			<InputToggle
				key='input-key-3'
				id='input-id-3'
				label='Free Wifi'
				name='input-toggle-name-3'
			/>
			<InputToggle
				key='input-key-4'
				id='input-id-4'
				label='Kid Friendly'
				name='input-toggle-name-4'
			/>
			<InputToggle
				key='input-key-5'
				id='input-id-5'
				label='Valet Parking'
				name='input-toggle-name-5'
			/>
		</>
	)
};

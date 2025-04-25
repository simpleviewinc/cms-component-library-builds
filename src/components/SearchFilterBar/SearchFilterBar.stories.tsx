import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import SearchFilterBar, {
	type SearchFilterBarProps,
} from './SearchFilterBar';

export default {
	title: 'UI Controls/Search/Filter Bar',
	component: SearchFilterBar,
} as Meta<typeof SearchFilterBar>;

const Template: StoryFn<typeof SearchFilterBar> = (
	args: SearchFilterBarProps,
) => {
	return (
		<div
			style={{
				paddingBlockStart: '2rem',
				paddingBlockEnd: '3rem',
			}}
		>
			<SearchFilterBar {...args} />
		</div>
	);
};

export const Default = Template.bind({});
Default.args = {
	query: 'Tacos',
	filterButtons: [
		{
			name: 'all',
			label: 'All',
			count: 56,
		},
		{
			name: 'listings',
			label: 'Listings',
			count: 20,
			icon: {
				name: 'list',
				appearance: 'regular',
			},
		},
		{
			name: 'blog',
			label: 'Blog',
			count: 14,
			icon: {
				name: 'file-lines',
				appearance: 'regular',
			},
		},
		{
			name: 'articles',
			label: 'Articles',
			count: 10,
			icon: {
				name: 'newspaper',
				appearance: 'regular',
			},
		},
		{
			name: 'pages',
			label: 'Pages',
			count: 6,
			icon: {
				name: 'window',
				appearance: 'regular',
			},
		},
		{
			name: 'offers',
			label: 'Offers',
			count: 5,
			icon: {
				name: 'ticket',
				appearance: 'regular',
			},
		},
		{
			name: 'events',
			label: 'Events',
			count: 1,
			icon: {
				name: 'calendar-days',
				appearance: 'regular',
			},
		},
	],
};
Default.parameters = {
	layout: 'fullscreen',
};
Default.argTypes = {
	onFilterButtonChange: {
		control: {
			disable: true,
		},
	},
	onQueryChange: {
		control: {
			disable: true,
		},
	},
	selectedFilterButton: {
		control: {
			disable: true,
		},
	},
	defaultFilterButton: {
		control: {
			disable: true,
		},
	},
};

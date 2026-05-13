import React, { useState } from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import {
	faCalendarDays,
	faFileLines,
	faList,
	faNewspaper,
	faTicket,
	faWindow,
} from '@fortawesome/pro-regular-svg-icons';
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
Default.decorators = [
	(Story, { args }) => {
		const [selectedFilter, setSelectedFilter] = useState<
			undefined | string
		>();
		const [query, setQuery] = useState('');

		return (
			<Story
				args={{
					...args,
					selectedFilterButton: selectedFilter,
					onFilterButtonChange: setSelectedFilter,
					query,
					onQueryChange: setQuery,
				}}
			/>
		);
	},
];
Default.args = {
	query: 'Tacos',
	filterButtons: [
		{
			name: 'all',
			label: 'All',
			count: 0,
		},
		{
			name: 'listings',
			label: 'Listings',
			count: undefined,
			icon: {
				def: faList,
			},
		},
		{
			name: 'blog',
			label: 'Blog',
			count: 14,
			icon: {
				def: faFileLines,
			},
		},
		{
			name: 'articles',
			label: 'Articles',
			count: 10,
			icon: {
				def: faNewspaper,
			},
		},
		{
			name: 'pages',
			label: 'Pages',
			count: 6,
			icon: {
				def: faWindow,
			},
		},
		{
			name: 'offers',
			label: 'Offers',
			count: 5,
			icon: {
				def: faTicket,
			},
		},
		{
			name: 'events',
			label: 'Events',
			count: 1,
			icon: {
				def: faCalendarDays,
			},
		},
	],
};
Default.parameters = {
	layout: 'fullscreen',
};
Default.argTypes = {
	query: {
		control: {
			disable: true,
		},
	},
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

export const WithSubmitButton = Template.bind({});
WithSubmitButton.decorators = [
	(Story, { args }) => {
		const [selectedFilter, setSelectedFilter] = useState<
			undefined | string
		>();
		const [query, setQuery] = useState('');

		return (
			<Story
				args={{
					...args,
					selectedFilterButton: selectedFilter,
					onFilterButtonChange: setSelectedFilter,
					query,
					onQueryChange: setQuery,
				}}
			/>
		);
	},
];
WithSubmitButton.args = {
	...Default.args,
	query: '',
	showSearchSubmitButton: true,
};
WithSubmitButton.parameters = {
	layout: 'fullscreen',
};
WithSubmitButton.argTypes = {
	...Default.argTypes,
	showSearchSubmitButton: {
		control: {
			disable: true,
		},
	},
};

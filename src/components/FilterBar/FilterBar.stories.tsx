import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import FilterBar, { type FilterBarProps } from './FilterBar';

export default {
	title: 'UI Controls/LEO/Filter Bar',
	component: FilterBar,
} as Meta<typeof FilterBar>;

const Template: StoryFn<typeof FilterBar> = (
	args: FilterBarProps,
) => {
	return <FilterBar {...args} />;
};

export const Default = Template.bind({});
Default.args = {
	pageType: 'listings',
};

import { Meta, StoryFn } from '@storybook/react-webpack5';
import React from 'react';
import DateRange from './DateRange';

export default {
	title: 'System Assets/Date Range',
	component: DateRange,
} as Meta<typeof DateRange>;

const Template: StoryFn<typeof DateRange> = (args) => {
	return <DateRange {...args} />;
};

export const Default = Template.bind({});
Default.args = {
	startDate: new Date().toISOString(),
	endDate: new Date().toISOString(),
	format: 'MMM d, yy',
};

export const NoEndDate = Template.bind({});
NoEndDate.args = {
	startDate: new Date().toISOString(),
	format: 'MMM d, yy',
};

export const NoStartDate = Template.bind({});
NoStartDate.args = {
	endDate: new Date().toISOString(),
	format: 'MMM d, yy',
};

export const CustomSeparator = Template.bind({});
CustomSeparator.args = {
	startDate: new Date().toISOString(),
	endDate: new Date().toISOString(),
	separator: ' to ',
	format: 'MMM d, yy',
};

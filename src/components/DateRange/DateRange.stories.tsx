import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import DateRange from './DateRange';

export default {
	title: 'Components/UI/Patterns/DateRange',
	component: DateRange,
} as ComponentMeta<typeof DateRange>;

const Template: ComponentStory<typeof DateRange> = (args) => {
	return <DateRange {...args} />;
};

export const Default = Template.bind({});
Default.args = {
	startDate: new Date(),
	endDate: new Date(),
};

export const NoEndDate = Template.bind({});
NoEndDate.args = {
	startDate: new Date(),
};

export const NoStartDate = Template.bind({});
NoStartDate.args = {
	endDate: new Date(),
};

export const CustomSeparator = Template.bind({});
CustomSeparator.args = {
	startDate: new Date(),
	endDate: new Date(),
	separator: ' to ',
};

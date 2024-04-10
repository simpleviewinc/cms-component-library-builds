import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import Calendar, { type CalendarProps } from './Calendar';

export default {
	title: 'UI Controls/LEO/Date Picker/Calendar',
	component: Calendar,
} as Meta<typeof Calendar>;

const Template: StoryFn<typeof Calendar> = (
	args: CalendarProps,
) => {
	return <Calendar {...args} />;
};

export const Default = Template.bind({});
Default.args = {};

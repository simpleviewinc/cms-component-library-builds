import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import DatePicker, { type DatePickerProps } from './DatePicker';

export default {
	title: 'UI Controls/LEO/Date Picker',
	component: DatePicker,
} as Meta<typeof DatePicker>;

const Template: StoryFn<typeof DatePicker> = (
	args: DatePickerProps,
) => {
	return <DatePicker {...args} />;
};

export const Default = Template.bind({});
Default.args = {};

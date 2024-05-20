import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import DateTidbit, { type DateTidbitProps } from './DateTidbit';

export default {
	title: 'Widgets/Date Tidbit',
	component: DateTidbit,
} as Meta<typeof DateTidbit>;

const Template: StoryFn<typeof DateTidbit> = (
	args: DateTidbitProps,
) => {
	return <DateTidbit {...args} />;
};

export const Default = Template.bind({});
Default.args = {};

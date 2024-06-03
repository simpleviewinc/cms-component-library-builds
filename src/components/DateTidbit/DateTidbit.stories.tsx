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
Default.args = {
	date: '2023-02-13T00:00:00-07:00',
	heading: 3,
	title: 'Default Date Tidbit Slide Title',
	description:
		'This is the text style for the default tidbit slide. This is the text style for the default tidbit slide. This is the text style for the default tidbit slide. this is the text style for the default tidbit slide.',
	sizeVariant: 'md',
	link: {
		url: 'https://www.simpleviewinc.com',
		target: '_blank',
	},
};
Default.argTypes = {
	startDate: {
		table: {
			disable: true,
		},
	},
	endDate: {
		table: {
			disable: true,
		},
	},
};

export const Event = Template.bind({});
Event.args = {
	startDate: '2023-02-13T00:00:00-07:00',
	endDate: '2023-02-15T00:00:00-07:00',
	heading: 3,
	title: 'The 1975 At Their Very Best',
	description: 'Tucson Musica Hall',
	sizeVariant: 'md',
	link: {
		url: 'https://www.simpleviewinc.com',
		target: '_blank',
	},
};
Event.argTypes = {
	date: {
		table: {
			disable: true,
		},
	},
};

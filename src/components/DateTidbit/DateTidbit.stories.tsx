import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import { event } from '../../utils/test-data';
import DateTidbit, { type DateTidbitProps } from './DateTidbit';

type DateTidbitStoryArgs = DateTidbitProps & {
	width?: number;
};

const widthControl = {
	width: {
		control: {
			type: 'number',
			min: 300,
			max: 1000,
			step: 100,
		},
		description:
			'For Storybook testing only and is not a part of the Date Tidbit compponent. Sets the max-width (px) of the parent container.',
	},
};

export default {
	title: 'Widgets/Date Tidbit',
	component: DateTidbit,
} as Meta<DateTidbitStoryArgs>;

const Template: StoryFn<DateTidbitStoryArgs> = (
	args: DateTidbitStoryArgs,
) => {
	const { width = 600, ...rest } = args;

	return (
		<div
			style={{
				containerType: 'inline-size',
				maxWidth: `${width}px`,
			}}
		>
			<DateTidbit {...rest} />
		</div>
	);
};

export const Default = Template.bind({});
Default.args = {
	date: '2023-02-13T00:00:00-07:00',
	heading: 3,
	title: 'Default Date Tidbit Slide Title',
	description:
		'This is the text style for the default tidbit slide. This is the text style for the default tidbit slide. This is the text style for the default tidbit slide. this is the text style for the default tidbit slide.',
	link: {
		url: 'https://www.simpleviewinc.com',
		target: '_blank',
	},
	width: 600,
};
Default.argTypes = {
	...widthControl,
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
	title: event.title,
	venue: event.venue,
	cat: event.cat,
	description:
		'This is the text style for the default tidbit slide. This is the text style for the default tidbit slide. This is the text style for the default tidbit slide. this is the text style for the default tidbit slide.',
	link: {
		url: 'https://www.simpleviewinc.com',
		target: '_blank',
	},
	width: 600,
};
Event.argTypes = {
	...widthControl,
	date: {
		table: {
			disable: true,
		},
	},
};

import React from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import * as testData from '../../utils/test-data';
import DateTidbit, { type DateTidbitProps } from './DateTidbit';

type DateTidbitStoryArgs = DateTidbitProps & {
	width?: number;
};

const widthControl = {
	width: {
		control: {
			type: 'number' as const,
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
	title: testData.slide.title,
	description: testData.slide.description,
	link: testData.slide.link,
	date: '2023-10-31T00:00:00-07:00',
	heading: 3,
	width: 600,
};
Default.argTypes = {
	...widthControl,
};

export const Event = Template.bind({});
Event.args = {
	title: testData.event.title,
	link: testData.event.link,
	date: testData.event.nextDate,
	venue: testData.event.venue,
	category: testData.event.cat,
	heading: 3,
	width: 600,
};
Event.argTypes = {
	...widthControl,
};

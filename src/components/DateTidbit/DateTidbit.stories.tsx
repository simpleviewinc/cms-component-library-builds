import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import * as testData from '../../utils/test-data';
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
	data: {
		date: '2023-10-31T00:00:00-07:00',
		...testData.slide,
	},
	listingsCategoryMap: testData.listingsCategoryMap,
	heading: 3,
	width: 600,
};
Default.argTypes = {
	...widthControl,
};

export const Event = Template.bind({});
Event.args = {
	data: testData.event,
	listingsCategoryMap: testData.listingsCategoryMap,
	heading: 3,
	width: 600,
};
Event.argTypes = {
	...widthControl,
};

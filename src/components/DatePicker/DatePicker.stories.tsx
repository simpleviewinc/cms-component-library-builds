import React from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import DatePicker, { type DatePickerProps } from './DatePicker';

export default {
	title: 'UI Controls/LEO/Date Picker',
	component: DatePicker,
} as Meta<typeof DatePicker>;

// @ts-expect-error Storybook date only works as a number not a string
const Template: StoryFn<typeof DatePicker> = ({
	startDate: startDateArg,
	endDate: endDateArg,
	...args
}: Omit<DatePickerProps, 'startDate' | 'endDate'> & {
	startDate?: number;
	endDate?: number;
}) => {
	const [startDate, setStartDate] = React.useState<
		string | undefined
	>(
		startDateArg
			? new Date(startDateArg).toISOString()
			: new Date().toISOString(),
	);
	const [endDate, setEndDate] = React.useState<string | undefined>(
		endDateArg
			? new Date(endDateArg).toISOString()
			: new Date().toISOString(),
	);

	React.useEffect(() => {
		setStartDate(
			startDateArg
				? new Date(startDateArg).toISOString()
				: undefined,
		);
	}, [startDateArg]);

	React.useEffect(() => {
		setEndDate(
			endDateArg ? new Date(endDateArg).toISOString() : undefined,
		);
	}, [endDateArg]);
	return (
		<DatePicker
			startDate={startDate}
			endDate={endDate}
			setStartDate={setStartDate}
			setEndDate={setEndDate}
			{...args}
		/>
	);
};

export const Default = Template.bind({});
Default.args = {
	size: 'sm',
	firstDayOfWeek: 'Monday',
};
Default.argTypes = {
	startDate: {
		control: 'date',
		type: {
			name: 'number',
		},
	},
	endDate: {
		control: 'date',
		type: {
			name: 'number',
		},
	},
	setStartDate: {
		type: 'function',
	},
	setEndDate: {
		type: 'function',
	},
};

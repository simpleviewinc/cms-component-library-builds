import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import Calendar, { type CalendarProps } from './Calendar';

export default {
	title: 'UI Controls/LEO/Date Picker/Calendar',
	component: Calendar,
} as Meta<typeof Calendar>;

const Template: StoryFn<typeof Calendar> = ({
	size,
	startDate: startDateArg,
	endDate: endDateArg,
	locale,
	firstDayOfWeek,
}: CalendarProps) => {
	const [startDate, setStartDate] = React.useState<string>(
		startDateArg
			? new Date(startDateArg).toISOString()
			: new Date().toISOString(),
	);
	const [endDate, setEndDate] = React.useState<string>(
		endDateArg
			? new Date(endDateArg).toISOString()
			: new Date().toISOString(),
	);

	React.useEffect(() => {
		setStartDate(
			startDateArg
				? new Date(startDateArg).toISOString()
				: new Date().toISOString(),
		);
	}, [startDateArg]);

	React.useEffect(() => {
		setEndDate(
			endDateArg
				? new Date(endDateArg).toISOString()
				: new Date().toISOString(),
		);
	}, [endDateArg]);

	return (
		<>
			<Calendar
				size={size}
				startDate={startDate}
				endDate={endDate}
				setStartDate={setStartDate}
				setEndDate={setEndDate}
				locale={locale}
				firstDayOfWeek={firstDayOfWeek}
			/>
			<br />
			<br />
			<p>
				Start Date: <code>{startDate}</code>
			</p>
			<p>
				End Date: <code>{endDate}</code>
			</p>
		</>
	);
};

export const Default = Template.bind({});
Default.args = {
	size: 'sm',
	startDate: '2024-04-11T18:15:19.608Z',
	endDate: '2024-04-19T18:15:19.608Z',
	locale: 'en-US',
	firstDayOfWeek: 1,
	setStartDate: ((_date: string) => {}) as React.Dispatch<
		React.SetStateAction<string>
	>,
	setEndDate: ((_date: string) => {}) as React.Dispatch<
		React.SetStateAction<string>
	>,
};
Default.argTypes = {
	// startDate: {
	// 	control: 'text'
	// },
	// endDate: {
	// 	control: 'text'
	// },
	setStartDate: {
		control: 'function',
	},
	setEndDate: {
		control: 'function',
	},
};

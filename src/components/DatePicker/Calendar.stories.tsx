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
	defaultTime,
}: CalendarProps) => {
	const [startDate, setStartDate] = React.useState<
		string | undefined
	>(startDateArg ? new Date(startDateArg).toISOString() : undefined);
	const [endDate, setEndDate] = React.useState<string | undefined>(
		endDateArg ? new Date(endDateArg).toISOString() : undefined,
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
		<>
			<Calendar
				size={size}
				startDate={startDate}
				endDate={endDate}
				setStartDate={setStartDate}
				setEndDate={setEndDate}
				locale={locale}
				firstDayOfWeek={firstDayOfWeek}
				defaultTime={defaultTime}
			/>
			<br />
			<br />
			<p>
				Start Date:{' '}
				<code>
					{typeof startDate === 'undefined'
						? 'undefined'
						: startDate}
				</code>
			</p>
			<p>
				End Date:{' '}
				<code>
					{typeof endDate === 'undefined'
						? 'undefined'
						: endDate}
				</code>
			</p>
		</>
	);
};

export const Default = Template.bind({});
Default.args = {
	size: 'sm',
	firstDayOfWeek: 1,
};
Default.argTypes = {
	setStartDate: {
		control: 'function',
	},
	setEndDate: {
		control: 'function',
	},
};

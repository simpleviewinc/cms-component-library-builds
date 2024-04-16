import React from 'react';

export type FollowLastChangedDateProps = {
	startDate?: string | undefined;
	endDate?: string | undefined;
	calendarDate: Date;
	setCalendarDate: React.Dispatch<React.SetStateAction<Date>>;
};

export default function useFollowLastChangedDate({
	startDate,
	endDate,
	calendarDate,
	setCalendarDate,
}: FollowLastChangedDateProps) {
	const prevStartDate = React.useRef<string | undefined>();
	const prevEndDate = React.useRef<string | undefined>();

	React.useEffect(() => {
		if (
			prevStartDate.current === startDate &&
			prevEndDate.current === endDate
		) {
			return;
		}

		let newCalendarDate = new Date(startDate || endDate || '');

		if (!!startDate && prevStartDate.current !== startDate) {
			newCalendarDate = new Date(startDate);
		} else if (!!endDate && prevEndDate.current !== endDate) {
			newCalendarDate = new Date(endDate);
		}

		if (
			newCalendarDate.getMonth() !== calendarDate.getMonth() ||
			newCalendarDate.getFullYear() !== calendarDate.getFullYear()
		) {
			setCalendarDate(
				new Date(newCalendarDate.toISOString().split('T')[0]),
			);
		}

		prevStartDate.current = startDate;
		prevEndDate.current = endDate;
	}, [startDate, endDate, calendarDate, setCalendarDate]);
}

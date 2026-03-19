import React from 'react';

export type FollowLastChangedDateProps = {
	startDate?: string | undefined;
	endDate?: string | undefined;
	calendarDate: Date;
	setCalendarDate: React.Dispatch<React.SetStateAction<Date>>;
};

function fixDateTime(date?: Date): Date | undefined {
	if (!date) return undefined;
	try {
		return new Date(`${date.toISOString().split('T')[0]}T00:00:00`);
	} catch (_e) {
		return undefined;
	}
}

export default function useFollowLastChangedDate({
	startDate,
	endDate,
	calendarDate,
	setCalendarDate,
}: FollowLastChangedDateProps) {
	const prevStartDate = React.useRef<string | undefined>(undefined);
	const prevEndDate = React.useRef<string | undefined>(undefined);

	React.useEffect(() => {
		if (
			prevStartDate.current === startDate &&
			prevEndDate.current === endDate
		) {
			return;
		}

		let newCalendarDate: Date | undefined = new Date(
			startDate || endDate || '',
		);

		if (!!startDate && prevStartDate.current !== startDate) {
			newCalendarDate = new Date(startDate);
		} else if (!!endDate && prevEndDate.current !== endDate) {
			newCalendarDate = new Date(endDate);
		}

		if (
			newCalendarDate.getMonth() !== calendarDate.getMonth() ||
			newCalendarDate.getFullYear() !== calendarDate.getFullYear()
		) {
			newCalendarDate = fixDateTime(newCalendarDate);
			if (newCalendarDate) {
				setCalendarDate(newCalendarDate);
			}
		}

		prevStartDate.current = startDate;
		prevEndDate.current = endDate;
	}, [startDate, endDate, calendarDate, setCalendarDate]);
}

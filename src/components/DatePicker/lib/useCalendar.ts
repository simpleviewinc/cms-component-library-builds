import useCalendarDays from './useCalendarDays';
import useCalendarRows from './useCalendarRows';

export type CalendarProps = {
	locale: string;
	calendarDate: Date;
	firstDayOfWeek: number;
	startDate?: string | undefined;
	endDate?: string | undefined;
	startDateTime: () => string;
	endDateTime: () => string;
};

// Combines useCalendarDays and useCalendarRows which are kept separate
// due to their complexity
// useCalendarDays calculates days to display in a calendar, and
// useCalendarRows splits them into rows and adds active, selected,
// and range position attributes to each day.
export default function useCalendar({
	locale,
	calendarDate,
	firstDayOfWeek,
	startDate,
	endDate,
	startDateTime,
	endDateTime,
}: CalendarProps) {
	// Assemble the calendar
	const { monthAndYearLabel, days } = useCalendarDays({
		locale,
		calendarDate,
		firstDayOfWeek,
	});

	// Split calendar days into rows
	const rows = useCalendarRows({
		days,
		startDate,
		endDate,
		startDateTime,
		endDateTime,
	});

	return {
		monthAndYearLabel,
		rows,
	};
}

export type CalendarMonthNavProps = {
	calendarDate: Date;
	setCalendarDate: React.Dispatch<React.SetStateAction<Date>>;
	setFocusedDate: React.Dispatch<React.SetStateAction<string>>;
};

export default function useCalendarMonthNav({
	calendarDate,
	setCalendarDate,
	setFocusedDate,
}: CalendarMonthNavProps) {
	function toPrevMonth() {
		const newCalendarDate = new Date(
			`${
				new Date(
					calendarDate.getFullYear(),
					calendarDate.getMonth() - 1,
					1,
				)
					.toISOString()
					.split('T')[0]
			}T00:00:00`,
		);
		setCalendarDate(newCalendarDate);
		setFocusedDate(newCalendarDate.toISOString().split('T')[0]);
	}

	function toNextMonth() {
		const newCalendarDate = new Date(
			`${
				new Date(
					calendarDate.getFullYear(),
					calendarDate.getMonth() + 1,
					1,
				)
					.toISOString()
					.split('T')[0]
			}T00:00:00`,
		);
		setCalendarDate(newCalendarDate);
		setFocusedDate(newCalendarDate.toISOString().split('T')[0]);
	}

	return {
		toPrevMonth,
		toNextMonth,
	};
}

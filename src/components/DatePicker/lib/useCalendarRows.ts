import React from 'react';
import { CalendarDay } from './useCalendarDays';
import { DateButtonProps } from '../DateButton';

export type CalendarRowDay = {
	isActive: boolean;
	isSelected: boolean;
	rangePosition: DateButtonProps['rangePosition'];
} & CalendarDay;

export type CalendarRowProps = {
	days: CalendarDay[];
	startDate?: string | undefined;
	endDate?: string | undefined;
	startDateTime: () => string;
	endDateTime: () => string;
};

// Splits days into rows and adds active, selected, and range position attributes
export default function useCalendarRows({
	days,
	startDate,
	endDate,
	startDateTime,
	endDateTime,
}: CalendarRowProps) {
	const [rows, setRows] = React.useState<CalendarRowDay[][]>([]);
	React.useEffect(() => {
		const newRows: CalendarRowDay[][] = [];
		for (let rowIdx = 0; rowIdx < days.length; rowIdx += 7) {
			const row: CalendarRowDay[] = [];
			for (let colIdx = 0; colIdx < 7; colIdx++) {
				const day = days[rowIdx + colIdx] as CalendarRowDay;
				day.isActive = false;
				day.isSelected = false;
				day.rangePosition = 'middle';

				// Check if the day is the start or end date (active)
				if (startDate || endDate) {
					day.isActive =
						startDate?.split('T')?.[0] === day.date ||
						endDate?.split('T')?.[0] === day.date;
				}

				// Check if the day is within the start and end date (selected)
				if (startDate && endDate) {
					day.isSelected =
						new Date(`${day.date}T${startDateTime()}`) >=
							new Date(startDate) &&
						new Date(`${day.date}T${endDateTime()}`) <=
							new Date(endDate);
				}

				// Check if the day is at the start or end of the row
				if (colIdx === 0) {
					day.rangePosition = 'leading-edge';
				} else if (colIdx === 6) {
					day.rangePosition = 'trailing-edge';
				}

				// Disable the highlight if start and end date are on the same day
				// or if they both land on the start/end of a row
				if (startDate?.split('T')?.[0] === day.date) {
					if (
						colIdx === 0 ||
						colIdx === 6 ||
						endDate?.split('T')?.[0] === day.date
					) {
						day.rangePosition = 'disabled';
					} else {
						day.rangePosition = 'leading-edge';
					}
				}
				if (endDate?.split('T')?.[0] === day.date) {
					if (
						colIdx === 0 ||
						colIdx === 6 ||
						startDate?.split('T')?.[0] === day.date
					) {
						day.rangePosition = 'disabled';
					} else {
						day.rangePosition = 'trailing-edge';
					}
				}

				row.push(day);
			}
			newRows.push(row);
		}
		setRows(newRows);
	}, [days, startDate, endDate, startDateTime, endDateTime]);

	return rows;
}

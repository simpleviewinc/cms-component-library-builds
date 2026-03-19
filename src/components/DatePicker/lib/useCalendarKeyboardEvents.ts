import React from 'react';

export type KeyboardEventsProps = {
	calendarRef: React.RefObject<HTMLDivElement | null>;
	calendarDate: Date;
	setCalendarDate: React.Dispatch<React.SetStateAction<Date>>;
	startDate: string | undefined;
	endDate: string | undefined;
};

// Get the first cell in a week
function getFirstCellInRow(root: HTMLElement, date: string): Date {
	const currentEl = root.querySelector(`[data-date="${date}"]`);
	const dateEls =
		currentEl?.parentElement?.querySelectorAll('[data-date]');
	const targetEl = dateEls?.[0] as HTMLElement;
	const targetDate = (targetEl as HTMLElement)?.dataset?.date;

	return new Date(`${targetDate || date}T00:00:00`);
}

// Get the last cell in a week
function getLastCellInRow(root: HTMLElement, date: string): Date {
	const currentEl = root.querySelector(`[data-date="${date}"]`);
	const dateEls =
		currentEl?.parentElement?.querySelectorAll('[data-date]');
	const targetEl = dateEls?.[dateEls.length - 1] as HTMLElement;
	const targetDate = (targetEl as HTMLElement)?.dataset?.date;

	return new Date(`${targetDate || date}T00:00:00`);
}

// Focus the date element, keep trying if it doesn't exist
function focusDateElement(root: HTMLElement, date: string) {
	const el = root.querySelector(`[data-date="${date}"]`);

	if (el) {
		(el as HTMLElement).focus();
		return;
	}

	requestAnimationFrame(() => {
		focusDateElement(root, date);
	});
}

export default function useKeyboardEvents({
	calendarRef,
	calendarDate,
	setCalendarDate,
	startDate,
	endDate,
}: KeyboardEventsProps) {
	// Track the focused date
	const [focusedDate, setFocusedDate] = React.useState<string>(
		new Date(calendarDate.getFullYear(), calendarDate.getMonth(), 1)
			.toISOString()
			.split('T')[0],
	);

	// Keyboard navigation
	React.useEffect(() => {
		if (!calendarRef.current) return () => {};
		const root = calendarRef.current;

		const handleKeyDown = (e: KeyboardEvent) => {
			const newFocusedDateObj = new Date(
				`${focusedDate}T00:00:00`,
			);

			switch (e.key) {
				// Move back one day
				case 'ArrowLeft':
					e.preventDefault();
					newFocusedDateObj.setDate(
						newFocusedDateObj.getDate() - 1,
					);
					break;
				// Move forward one day
				case 'ArrowRight':
					newFocusedDateObj.setDate(
						newFocusedDateObj.getDate() + 1,
					);
					break;
				// Move forward one week
				case 'ArrowUp':
					e.preventDefault();
					newFocusedDateObj.setDate(
						newFocusedDateObj.getDate() - 7,
					);
					break;
				// Move back one week
				case 'ArrowDown':
					e.preventDefault();
					newFocusedDateObj.setDate(
						newFocusedDateObj.getDate() + 7,
					);
					break;
				// Move back one month
				case 'PageUp':
					e.preventDefault();
					newFocusedDateObj.setMonth(
						newFocusedDateObj.getMonth() - 1,
					);
					// If the month doesn't change (jumps to 1st or 2nd of the same month),
					// set the date to the last day of the previous month instead
					if (
						new Date(
							`${focusedDate}T00:00:00`,
						).getMonth() === newFocusedDateObj.getMonth()
					) {
						newFocusedDateObj.setDate(0);
					}
					break;
				// Move forward one month
				case 'PageDown':
					e.preventDefault();
					newFocusedDateObj.setMonth(
						newFocusedDateObj.getMonth() + 1,
					);
					// If that skips a month (e.g. March 31st to May 1st),
					// set the date to the last day of the next month instead (e.g. April 30th)
					if (
						new Date(`${focusedDate}T00:00:00`).getMonth() +
							1 <
						newFocusedDateObj.getMonth()
					) {
						newFocusedDateObj.setDate(
							newFocusedDateObj.getDate() - 1,
						);
					}
					break;
				// Move to the first day of this week,
				// or the first day of the month if `ctrl` is held
				case 'Home':
					e.preventDefault();
					if (e.ctrlKey) {
						newFocusedDateObj.setDate(1);
						break;
					}
					newFocusedDateObj.setDate(
						getFirstCellInRow(root, focusedDate)?.getDate(),
					);
					break;
				// Move to the last day of this week,
				// or the last day of the month if `ctrl` is held
				case 'End':
					e.preventDefault();
					if (e.ctrlKey) {
						newFocusedDateObj.setMonth(
							newFocusedDateObj.getMonth() + 1,
							0,
						);
						break;
					}
					newFocusedDateObj.setDate(
						getLastCellInRow(root, focusedDate)?.getDate(),
					);
					break;
				default:
					return;
			}

			const newFocusedDate = newFocusedDateObj
				.toISOString()
				.split('T')[0];

			if (newFocusedDate !== focusedDate) {
				// Update calendar date if month/year changes
				if (
					new Date(
						newFocusedDateObj.getFullYear(),
						newFocusedDateObj.getMonth(),
						1,
					) !== calendarDate
				) {
					setCalendarDate(
						new Date(
							`${
								new Date(
									newFocusedDateObj.getFullYear(),
									newFocusedDateObj.getMonth(),
									1,
								)
									.toISOString()
									.split('T')[0]
							}T00:00:00`,
						),
					);
				}
				// Update focused date
				setFocusedDate(newFocusedDate);
				// Focus the new date
				requestAnimationFrame(() => {
					focusDateElement(root, newFocusedDate);
				});
			}
		};

		root.addEventListener('keydown', handleKeyDown);

		return () => {
			root.removeEventListener('keydown', handleKeyDown);
		};
	}, [focusedDate, calendarRef, calendarDate, setCalendarDate]);

	const prevStartDate = React.useRef(startDate);
	const prevEndDate = React.useRef(endDate);
	React.useEffect(() => {
		let newFocusedDate = focusedDate;

		if (startDate && prevStartDate.current !== startDate) {
			[newFocusedDate] = startDate.split('T');
		} else if (endDate && prevEndDate.current !== endDate) {
			[newFocusedDate] = endDate.split('T');
		}

		if (newFocusedDate !== focusedDate) {
			setFocusedDate(newFocusedDate);
		}

		prevStartDate.current = startDate;
		prevEndDate.current = endDate;
	}, [startDate, endDate, focusedDate]);

	return {
		focusedDate,
		setFocusedDate,
	};
}

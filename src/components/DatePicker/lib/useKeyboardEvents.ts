import React from 'react';

export type KeyboardEventsProps = {
	calendarRef: React.RefObject<HTMLDivElement>;
	calendarDate: Date;
	setCalendarDate: React.Dispatch<React.SetStateAction<Date>>;
};

export default function useKeyboardEvents({
	calendarRef,
	calendarDate,
	setCalendarDate,
}: KeyboardEventsProps) {
	// Track the focused date
	const [focusedDate, setFocusedDate] = React.useState<string>(
		new Date(calendarDate.getFullYear(), calendarDate.getMonth(), 1)
			.toISOString()
			.split('T')[0],
	);

	React.useEffect(() => {
		if (!calendarRef.current) return () => {};
		const root = calendarRef.current;

		const handleKeyDown = (e: KeyboardEvent) => {
			const newFocusedDateObj = new Date(focusedDate);
			if (e.key === 'ArrowLeft') {
				e.preventDefault();
				newFocusedDateObj.setDate(
					newFocusedDateObj.getDate() - 1,
				);
			} else if (e.key === 'ArrowRight') {
				newFocusedDateObj.setDate(
					newFocusedDateObj.getDate() + 1,
				);
			} else if (e.key === 'ArrowUp') {
				e.preventDefault();
				newFocusedDateObj.setDate(
					newFocusedDateObj.getDate() - 7,
				);
			} else if (e.key === 'ArrowDown') {
				e.preventDefault();
				newFocusedDateObj.setDate(
					newFocusedDateObj.getDate() + 7,
				);
			}

			const newFocusedDate = newFocusedDateObj
				.toISOString()
				.split('T')[0];

			if (newFocusedDate !== focusedDate) {
				// Update calendar date if month/year changes
				if (
					newFocusedDateObj.getMonth() !==
						calendarDate.getMonth() ||
					newFocusedDateObj.getFullYear() !==
						calendarDate.getFullYear()
				) {
					setCalendarDate(new Date(newFocusedDate));
				}
				// Update focused date
				setFocusedDate(newFocusedDate);
				// Focus new date (wait for the calendar to update if needed)
				// TODO: Create a waitFor function instead of setTimeout
				setTimeout(() => {
					(
						root.querySelector(
							`[data-date="${newFocusedDate}"]`,
						) as HTMLElement
					)?.focus();
				}, 5);

				root.removeEventListener('keydown', handleKeyDown);
			}
		};

		// Set up event listeners, wait for calendar to update if needed
		// TODO: Create a waitFor function instead of setTimeout
		setTimeout(() => {
			root.addEventListener('keydown', handleKeyDown);
		}, 5);

		return () => {
			root.removeEventListener('keydown', handleKeyDown);
		};
	}, [focusedDate, calendarRef, calendarDate]);

	return {
		focusedDate,
		setFocusedDate,
	};
}

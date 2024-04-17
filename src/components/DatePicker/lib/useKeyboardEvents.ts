import React from 'react';

export type KeyboardEventsProps = {
	calendarRef: React.RefObject<HTMLDivElement>;
	calendarDate: Date;
	setCalendarDate: React.Dispatch<React.SetStateAction<Date>>;
};

// Focus the date element, keep trying if it doesn't exist
function focusDateElement(root: HTMLElement, date: string) {
	const el = root.querySelector(`[data-date="${date}"]`);

	if (el) {
		(el as HTMLElement).focus();
		return;
	}

	setTimeout(() => {
		focusDateElement(root, date);
	}, 5);
}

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
			const newFocusedDateObj = new Date(
				`${focusedDate}T00:00:00`,
			);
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
				focusDateElement(root, newFocusedDate);
			}
		};

		root.addEventListener('keydown', handleKeyDown);

		return () => {
			root.removeEventListener('keydown', handleKeyDown);
		};
	}, [focusedDate, calendarRef, calendarDate, setCalendarDate]);

	return {
		focusedDate,
		setFocusedDate,
	};
}

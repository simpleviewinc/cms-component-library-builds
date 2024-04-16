export type HandleDateSelectionProps = {
	startDate?: string | undefined;
	endDate?: string | undefined;
	setStartDate: React.Dispatch<
		React.SetStateAction<string | undefined>
	>;
	setEndDate: React.Dispatch<
		React.SetStateAction<string | undefined>
	>;
	startDateTime: () => string;
	endDateTime: () => string;
	setFocusedDate: React.Dispatch<React.SetStateAction<string>>;
};

export default function useHandleDateSelection({
	startDate,
	endDate,
	setStartDate,
	setEndDate,
	startDateTime,
	endDateTime,
	setFocusedDate,
}: HandleDateSelectionProps) {
	function handler(date: string) {
		// If start date is selected, but no end date, set the end date
		if (startDate && !endDate) {
			// If the new end date is before the start date, switch them
			if (
				new Date(`${date}T${endDateTime()}`) <
				new Date(startDate)
			) {
				setEndDate(
					`${startDate.split('T')[0]}T${endDateTime()}`,
				);
				setStartDate(`${date}T${startDateTime()}`);
			} else {
				setEndDate(`${date}T${endDateTime()}`);
			}
		} else {
			// If no date is selected or both were selected, set the start date and clear the end date
			setStartDate(`${date}T${startDateTime()}`);
			setEndDate(undefined);
		}

		setFocusedDate(
			new Date(`${date}`).toISOString().split('T')[0],
		);
	}

	return handler;
}

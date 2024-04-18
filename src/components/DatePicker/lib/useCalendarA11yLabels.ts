import React from 'react';

export type CalendarA11yLabelsProps = {
	startDate: string | undefined;
	endDate: string | undefined;
	locale: string;
};

export default function useCalendarA11yLabels({
	startDate,
	endDate,
	locale,
}: CalendarA11yLabelsProps) {
	const [screenReaderDate, setScreenReaderDate] = React.useState(
		startDate && `${startDate}`,
	);
	React.useEffect(() => {
		if (startDate && !endDate) {
			setScreenReaderDate(
				`Date range: ${new Date(startDate).toLocaleString(
					locale,
					{
						day: 'numeric',
						month: 'long',
						year: 'numeric',
					},
				)} selected, select another date to complete the range`,
			);
		} else if (startDate && endDate) {
			setScreenReaderDate(
				`Date range: ${new Date(startDate).toLocaleString(
					locale,
					{
						day: 'numeric',
						month: 'long',
						year:
							new Date(startDate).getFullYear() ===
							new Date(endDate).getFullYear()
								? undefined
								: 'numeric',
					},
				)} through ${new Date(endDate).toLocaleString(locale, {
					day: 'numeric',
					month: 'long',
					year: 'numeric',
				})} selected`,
			);
		} else {
			setScreenReaderDate(`Date range: 0 of 2 dates selected`);
		}
	}, [startDate, endDate, locale]);

	return {
		screenReaderDate,
	};
}

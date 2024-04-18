import React from 'react';

export type WeekdayNames = {
	short: string;
	long: string;
};

export default function useWeekdayNames(
	locale: string,
): WeekdayNames[] {
	const [weekdayNames, setWeekdayNames] = React.useState<
		WeekdayNames[]
	>([]);
	React.useEffect(() => {
		setWeekdayNames(
			Array.from(Array(7).keys()).map((i) => {
				return {
					short: new Date(
						Date.UTC(2017, 0, 2 + i),
					).toLocaleString(locale, { weekday: 'short' }),
					long: new Date(
						Date.UTC(2017, 0, 2 + i),
					).toLocaleString(locale, { weekday: 'long' }),
				};
			}),
		);
	}, [locale]);

	return weekdayNames;
}

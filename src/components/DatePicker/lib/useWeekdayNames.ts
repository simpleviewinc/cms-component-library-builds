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
				const now = new Date();
				now.setDate(now.getDate() - (now.getDay() - i));
				return {
					short: now.toLocaleString(locale, {
						weekday: 'short',
					}),
					long: now.toLocaleString(locale, {
						weekday: 'long',
					}),
				};
			}),
		);
	}, [locale]);

	return weekdayNames;
}

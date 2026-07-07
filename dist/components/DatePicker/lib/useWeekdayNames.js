import React from 'react';
export default function useWeekdayNames(locale) {
    const [weekdayNames, setWeekdayNames] = React.useState([]);
    React.useEffect(() => {
        setWeekdayNames(Array.from(Array(7).keys()).map((i) => {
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
        }));
    }, [locale]);
    return weekdayNames;
}

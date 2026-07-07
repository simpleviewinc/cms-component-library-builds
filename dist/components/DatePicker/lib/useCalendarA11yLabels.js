import React from 'react';
export default function useCalendarA11yLabels({ startDate, endDate, locale, }) {
    const [screenReaderDate, setScreenReaderDate] = React.useState(startDate && `${startDate}`);
    React.useEffect(() => {
        if (startDate && !endDate) {
            setScreenReaderDate(`Single Date: ${new Date(startDate).toLocaleString(locale, {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
            })} selected, you may select another date to create a range`);
        }
        else if (startDate && endDate) {
            setScreenReaderDate(`Date range: ${new Date(startDate).toLocaleString(locale, {
                day: 'numeric',
                month: 'long',
                year: new Date(startDate).getFullYear() ===
                    new Date(endDate).getFullYear()
                    ? undefined
                    : 'numeric',
            })} through ${new Date(endDate).toLocaleString(locale, {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
            })} selected`);
        }
        else {
            setScreenReaderDate(`No dates selected`);
        }
    }, [startDate, endDate, locale]);
    return {
        screenReaderDate,
    };
}

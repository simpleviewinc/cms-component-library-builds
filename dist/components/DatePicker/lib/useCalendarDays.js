import React from 'react';
// Calculates days to display in a calendar
export default function useCalendarDays({ locale, calendarDate, firstDayOfWeek, }) {
    // The month and year we're currently displaying in the calendar
    const [monthAndYearLabel, setMonthAndYearLabel] = React.useState('');
    // All days in the calendar
    const [days, setDays] = React.useState([]);
    // Calculates the days to display in the calendar
    React.useEffect(() => {
        setMonthAndYearLabel(calendarDate.toLocaleString(locale, {
            month: 'long',
            year: 'numeric',
        }));
        // Number of days in this month
        const daysInMonth = new Date(calendarDate.getFullYear(), calendarDate.getMonth() + 1, 0).getDate();
        // Number of days in the previous month
        const daysInPreviousMonth = new Date(calendarDate.getFullYear(), calendarDate.getMonth(), 0).getDate();
        // First day of the week in this month
        const firstDayOfMonth = new Date(calendarDate.getFullYear(), calendarDate.getMonth(), 1).getDay();
        // Number of days from previous month to show
        let prevMonthDaysCount = 0;
        if (firstDayOfMonth > firstDayOfWeek) {
            prevMonthDaysCount = firstDayOfMonth - firstDayOfWeek;
        }
        else if (firstDayOfMonth < firstDayOfWeek) {
            prevMonthDaysCount = 7 - (firstDayOfWeek - firstDayOfMonth);
        }
        if (prevMonthDaysCount === 7) {
            prevMonthDaysCount = 0;
        }
        // Number of days from next month to show
        let nextMonthDaysCount = 7 - ((prevMonthDaysCount + daysInMonth) % 7);
        if (nextMonthDaysCount === 7) {
            nextMonthDaysCount = 0;
        }
        // The days to display
        const newDays = [];
        // Add the days in the previous month
        const prevMonthDate = new Date(calendarDate);
        prevMonthDate.setMonth(prevMonthDate.getMonth() - 1);
        for (let i = prevMonthDaysCount; i > 0; i--) {
            const date = `${String(prevMonthDate.getFullYear()).padStart(4, '0')}-${String(prevMonthDate.getMonth() + 1).padStart(2, '0')}-${String(daysInPreviousMonth - i + 1).padStart(2, '0')}`;
            newDays.push({
                dayOfMonth: new Date(date).toLocaleString(locale, {
                    timeZone: 'UTC',
                    day: 'numeric',
                }),
                disabled: true,
                date,
            });
        }
        // Add the days in the current month
        for (let i = 1; i <= daysInMonth; i++) {
            const date = `${String(calendarDate.getFullYear()).padStart(4, '0')}-${String(calendarDate.getMonth() + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
            newDays.push({
                dayOfMonth: new Date(date).toLocaleString(locale, {
                    timeZone: 'UTC',
                    day: 'numeric',
                }),
                disabled: false,
                date,
            });
        }
        // Add the days in the next month
        const nextMonthDate = new Date(calendarDate);
        nextMonthDate.setMonth(nextMonthDate.getMonth() + 1);
        for (let i = 1; i <= nextMonthDaysCount; i++) {
            const date = `${String(nextMonthDate.getFullYear()).padStart(4, '0')}-${String(nextMonthDate.getMonth() + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
            newDays.push({
                dayOfMonth: new Date(date).toLocaleString(locale, {
                    timeZone: 'UTC',
                    day: 'numeric',
                }),
                disabled: true,
                date,
            });
        }
        setDays(newDays);
    }, [calendarDate, firstDayOfWeek, locale]);
    return {
        monthAndYearLabel,
        days,
    };
}

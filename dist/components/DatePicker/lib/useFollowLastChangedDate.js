import React from 'react';
function fixDateTime(date) {
    if (!date)
        return undefined;
    try {
        return new Date(`${date.toISOString().split('T')[0]}T00:00:00`);
    }
    catch (_e) {
        return undefined;
    }
}
export default function useFollowLastChangedDate({ startDate, endDate, calendarDate, setCalendarDate, }) {
    const prevStartDate = React.useRef(undefined);
    const prevEndDate = React.useRef(undefined);
    React.useEffect(() => {
        if (prevStartDate.current === startDate &&
            prevEndDate.current === endDate) {
            return;
        }
        let newCalendarDate = new Date(startDate || endDate || '');
        if (!!startDate && prevStartDate.current !== startDate) {
            newCalendarDate = new Date(startDate);
        }
        else if (!!endDate && prevEndDate.current !== endDate) {
            newCalendarDate = new Date(endDate);
        }
        if (newCalendarDate.getMonth() !== calendarDate.getMonth() ||
            newCalendarDate.getFullYear() !== calendarDate.getFullYear()) {
            newCalendarDate = fixDateTime(newCalendarDate);
            if (newCalendarDate) {
                setCalendarDate(newCalendarDate);
            }
        }
        prevStartDate.current = startDate;
        prevEndDate.current = endDate;
    }, [startDate, endDate, calendarDate, setCalendarDate]);
}

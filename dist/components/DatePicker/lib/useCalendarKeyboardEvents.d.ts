import React from 'react';
export type KeyboardEventsProps = {
    calendarRef: React.RefObject<HTMLDivElement | null>;
    calendarDate: Date;
    setCalendarDate: React.Dispatch<React.SetStateAction<Date>>;
    startDate: string | undefined;
    endDate: string | undefined;
};
export default function useKeyboardEvents({ calendarRef, calendarDate, setCalendarDate, startDate, endDate, }: KeyboardEventsProps): {
    focusedDate: string;
    setFocusedDate: React.Dispatch<React.SetStateAction<string>>;
};

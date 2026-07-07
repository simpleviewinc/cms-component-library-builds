import React from 'react';
export type FollowLastChangedDateProps = {
    startDate?: string | undefined;
    endDate?: string | undefined;
    calendarDate: Date;
    setCalendarDate: React.Dispatch<React.SetStateAction<Date>>;
};
export default function useFollowLastChangedDate({ startDate, endDate, calendarDate, setCalendarDate, }: FollowLastChangedDateProps): void;

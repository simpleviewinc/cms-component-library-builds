import React from 'react';
import { SVComponentWithRef } from '../../../types/shared';
export type CalendarProps = {
    /**
     * The size of the calendar
     */
    size: 'sm' | 'lg';
    /**
     * The current start date. Should be an ISO 8601 string.
     */
    startDate?: string | undefined;
    /**
     * React state setter for the start date
     */
    setStartDate?: React.Dispatch<React.SetStateAction<string | undefined>>;
    /**
     * The current end date. Should be an ISO 8601 string.
     */
    endDate?: string | undefined;
    /**
     * React state setter for the end date
     */
    setEndDate?: React.Dispatch<React.SetStateAction<string | undefined>>;
    /**
     * Locale name, this affects formatting of dates/weekday/month names and languages. Defaults to browser locale.
     */
    locale?: string;
    /**
     * First day of the week to display on the calendar. (`0` = Sunday, `1` = Monday, etc.)
     */
    firstDayOfWeek?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
    /**
     * The default time portion of the ISO 8601 date string. Overrides the time portion of all dates
     */
    defaultTime?: string;
} & SVComponentWithRef;
/**
 * The Calendar component displays a calendar of date buttons.
 */
declare const Calendar: ({ size, startDate: startDateArg, setStartDate: setStartDateArg, endDate: endDateArg, setEndDate: setEndDateArg, className, locale: localeArg, firstDayOfWeek, defaultTime, ref, ...args }: CalendarProps) => React.JSX.Element;
export default Calendar;

import React from 'react';
import { SVComponentWithRef } from '../../types/shared';
export type DatePickerProps = {
    /**
     * The size of the DatePicker
     */
    size?: 'sm' | 'lg';
    /**
     * The first day of the week
     */
    firstDayOfWeek?: 'Sunday' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday';
    /**
     * The default time portion of the ISO 8601 date string. Overrides the time portion of all dates
     */
    defaultTime?: string;
    /**
     * React state setter for the start date
     */
    startDate?: string;
    /**
     * React state setter for the start date
     */
    setStartDate?: React.Dispatch<React.SetStateAction<string | undefined>>;
    /**
     * The current end date. Should be an ISO 8601 string.
     */
    endDate?: string;
    /**
     * React state setter for the end date
     */
    setEndDate?: React.Dispatch<React.SetStateAction<string | undefined>>;
    hideDateInputBoxes?: boolean;
} & SVComponentWithRef;
/**
 * The DatePicker component allows users to pick a date or range of dates.
 */
declare const DatePicker: ({ size, startDate: startDateArg, setStartDate: setStartDateArg, endDate: endDateArg, setEndDate: setEndDateArg, defaultTime, firstDayOfWeek, hideDateInputBoxes, className, ref, ...args }: DatePickerProps) => React.JSX.Element;
export default DatePicker;

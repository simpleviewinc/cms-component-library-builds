import React from 'react';
import { SVComponentWithRef } from '../../types/shared';
export type DateRangeProps = {
    /**
     * Sets the start date. Should be an ISO 8601 formatted date string.
     */
    startDate?: string;
    /**
     * Sets the prefix for the start date; only shows if there isn't an end date
     */
    startDatePrefix?: string;
    /**
     * Sets the end date. Should be an ISO 8601 formatted date string.
     */
    endDate?: string;
    /**
     * Sets the prefix for the end date; only shows if there isn't a start date
     */
    endDatePrefix?: string;
    /**
     * Sets the format of the date
     */
    format?: string;
    /**
     * Sets the separator between the dates
     */
    separator?: string;
} & SVComponentWithRef<'span'>;
/**
 * A component to quickly display the range between two dates with a consistent format
 */
declare const DateRange: ({ className, startDate, startDatePrefix, endDate, endDatePrefix, format, separator, ref, ...props }: DateRangeProps) => React.JSX.Element | null;
export default DateRange;

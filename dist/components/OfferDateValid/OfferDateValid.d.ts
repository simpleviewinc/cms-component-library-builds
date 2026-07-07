import React from 'react';
import { SVComponentWithRef } from '../../types/shared';
export type OfferDateValidProps = {
    /**
     * Sets a start date for the offer. Should be an ISO 8601 formatted date string.
     * This property gets passed into the `DateRange` component if an `endDate` is also present. Otherwise, it gets passed into the `Date` component.
     */
    startDate?: string;
    /**
     * Sets an end date for the offer. Should be an ISO 8601 formatted date string.
     * This property gets passed into the `DateRange` component if a `startDate` is also present. Otherwise, it gets passed into the `Date` component.
     */
    endDate?: string;
    /**
     * Sets the prefix for a valid date range. Default is 'Valid'.
     */
    validRangePrefix?: string;
    /**
     * Sets the prefix for a valid start date. Default is 'Valid Starting'.
     */
    validStartDatePrefix?: string;
    /**
     * Sets the prefix for a valid end date. Default is 'Valid Through'.
     */
    validEndDatePrefix?: string;
    /**
     * Sets the date format. This property ultimately gets passed into the `Date` component.
     */
    format?: string;
} & SVComponentWithRef<'span'>;
/**
 * The `OfferDateValid` component renders a prefix string with a date range or single date.
 */
declare const OfferDateValid: ({ startDate, endDate, validRangePrefix, validStartDatePrefix, validEndDatePrefix, format, className, ref, ...remainingProps }: OfferDateValidProps) => React.JSX.Element | null;
export default OfferDateValid;

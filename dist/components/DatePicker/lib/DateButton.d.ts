import React from 'react';
import { SVComponentWithRef } from '../../../types/shared';
export type DateButtonProps = {
    /**
     * Size of the button
     */
    size?: 'sm' | 'lg';
    /**
     * The day of the month
     */
    dayOfMonth: string | number;
    /**
     * Whether the button is selected/focused
     */
    active?: boolean;
    /**
     * Whether the button is in the selected range
     */
    selected?: boolean;
    /**
     * Position of the button in the range, controls whether the sides are highlighted
     */
    rangePosition?: 'leading-edge' | 'trailing-edge' | 'middle' | 'disabled';
} & SVComponentWithRef<'button'>;
/**
 * DateButton provides a button for date selection in a calendar.
 */
declare const DateButton: ({ dayOfMonth, size, active, selected, rangePosition, className, ref, ...args }: DateButtonProps) => React.JSX.Element;
export default DateButton;

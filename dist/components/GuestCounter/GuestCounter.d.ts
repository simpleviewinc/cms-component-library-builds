import React from 'react';
import { SVComponentWithRef } from '../../types/shared';
import { PopoverArgs } from '../../hooks/usePopover/usePopover';
export type GuestCounterProps = {
    /**
     * Maximum value of the counter
     */
    maxValue?: number;
    /**
     * Initial value of the counter
     */
    value?: number;
    /**
     * Function to be called when the value is updated.
     */
    onValueChange?: (target: number) => void;
    /**
     * Allows the position of the counter popover to be adjusted.
     */
    popoverPositionArgs?: PopoverArgs;
} & SVComponentWithRef;
/**
 * The GuestCounter component is a simple counter component that displays a number and allows the user to increment or decrement the number.
 */
declare const GuestCounter: ({ maxValue, value, onValueChange, className, popoverPositionArgs, ref, ...args }: GuestCounterProps) => React.JSX.Element;
export default GuestCounter;

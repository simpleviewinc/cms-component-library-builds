import React from 'react';
import { SVComponentWithRef } from '../../types/shared';
export type CounterProps = {
    /**
     * Minimum value of the counter
     */
    minValue?: number;
    /**
     * Maximum value of the counter
     */
    maxValue?: number;
    /**
     * Initial value of the counter
     */
    value?: number;
    /**
     * Function to be called when the previous/next buttons are clicked or the input value is changed.
     */
    onValueChange?: (target: number) => void;
    /**
     * Allows the values to use decimals in the counter.
     */
    allowDecimals?: boolean;
} & SVComponentWithRef;
/**
 * A component that displays a counter.
 */
declare const Counter: ({ minValue: minProp, maxValue: maxProp, value: valueProp, onValueChange, allowDecimals, className, ref, ...args }: CounterProps) => React.JSX.Element;
export default Counter;

import React from 'react';
import { SVComponentWithRef } from '../../types/shared';
export type RatePinProps = {
    /**
     * The rate value to display on the pin
     */
    rate: number;
    /**
     * The prefix symbol to display before the rate (i.e. `$`)
     */
    prefix?: string;
    /**
     * The suffix symbol to display after the rate (i.e. `€`). If a suffix is entered the prefix will not display.
     */
    suffix?: string;
} & SVComponentWithRef;
/**
 * The Map Rates Pin is intended to be used within the map component for booking listings.
 */
declare const RatePin: ({ className, rate, prefix, suffix, ref, ...args }: RatePinProps) => React.JSX.Element;
export default RatePin;

import React, { forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import { Text } from '../Text';
import styles from './RatePin.module.css';

// TODO: Delete `aria-label` and `sanitizedArgs` if not needed
// TODO: Swap `SVComponent` with `SVComponentWithChildren` if needed
// TODO: Delete all `TODO` comments in file.

export type RatePinProps = {
    /**
     * Aria label attribute for screen readers
     */
    rate: string
    /**
     * Aria label attribute for screen readers
     */
    'aria-label'?: string;
} & SVComponent &
    React.HtmlHTMLAttributes<HTMLDivElement>;

// TODO: Describe the component below. This description acts as Storybook documentation.
/*
 *
 */
const RatePin = forwardRef<HTMLDivElement, RatePinProps>(
    function RatePin({ className = '', rate, ...args }, ref) {
        const classes = getClasses({
            classes: ['rate-pin', ...className.trim().split(' ')],
            cssModules: [styles],
        });

        // const ariaLabel = args?.['aria-label'];
        const sanitizedArgs = { ...args };
        delete sanitizedArgs['aria-label'];

        return (
            <ErrorBoundary name='RatePin'>
                <div
                    ref={ref}
                    className={classes}
                    {...sanitizedArgs}
                >
                    {`$${rate}`}
                </div>
            </ErrorBoundary>
        );
    },
);

export default RatePin;

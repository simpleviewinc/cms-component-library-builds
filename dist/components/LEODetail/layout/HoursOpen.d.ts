import React from 'react';
import { SVComponentWithRef } from '../../../types/shared';
export type HoursOpenProps = {
    hoursOfOperation: {
        days: string;
        hours: string;
    }[];
} & SVComponentWithRef;
declare const HoursOpen: ({ hoursOfOperation, className, ref, ...otherProps }: HoursOpenProps) => React.JSX.Element;
export default HoursOpen;

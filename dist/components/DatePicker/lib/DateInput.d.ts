import React from 'react';
import { SVComponentWithRef } from '../../../types/shared';
export type DateInputProps = {
    /**
     * The id of the input
     */
    id?: string;
    /**
     * The name of the input
     */
    name: string;
    /**
     * The label of the input
     */
    label: string;
    /**
     * The size of the input
     */
    size: 'sm' | 'lg';
    /**
     * An ISO string representing the date (e.g. 2022-01-01T00:00:00.000Z)
     */
    date?: string | undefined;
    /**
     * The function to set the date
     */
    setDate: React.Dispatch<React.SetStateAction<string | undefined>>;
    /**
     * The default time portion of the ISO 8601 date string. Overrides the time portion of all dates
     */
    defaultTime?: string;
} & Omit<SVComponentWithRef<'input'>, 'type' | 'size' | 'id' | 'name' | 'label'>;
/**
 * The date input component allows users to pick a date by typing in the input.
 */
declare const DateInput: ({ id, date, label, name, setDate, defaultTime, size, className, ref, ...args }: DateInputProps) => React.JSX.Element;
export default DateInput;

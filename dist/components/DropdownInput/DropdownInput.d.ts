import React from 'react';
import { SVComponentWithRef } from '../../types/shared';
export type DropdownOption = {
    /**
     * The value of the option.
     */
    value: string;
    /**
     * The label of the option.
     */
    label: string;
};
export type DropdownInputProps = {
    /**
     * Label for the dropdown input.
     */
    label: string;
    /**
     * Programmatic name of the dropdown input.
     */
    name: string;
    /**
     * The hint text shown below the dropdown input.
     */
    hint?: string;
    /**
     * The options to display in the dropdown input.
     */
    options: DropdownOption[];
    /**
     * The default selected value of the dropdown input. This should be the `value` of one of the supplied `options`.
     */
    defaultValue?: string;
    /**
     * When set to `true` a 'clear' button will become visible once a selection has been made allowing the field to be cleared.
     */
    isClearable?: boolean;
    /**
     * The option to hide or display the label visually. The label content will still be present for screen readers while the label is hidden.
     */
    labelHidden?: boolean;
} & SVComponentWithRef<'input'>;
/**
 * The `DropdownInput` component allows users to select one option from a list.
 */
declare const DropdownInput: ({ id, label, name, options, hint, placeholder, defaultValue, disabled, isClearable, labelHidden, className, ref, ...args }: DropdownInputProps) => React.JSX.Element;
export default DropdownInput;

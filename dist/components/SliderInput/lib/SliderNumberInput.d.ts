import React from 'react';
import { SVComponentWithRef } from '../../../types/shared';
export type SliderNumberInputSizes = 'sm' | 'md';
export type SliderNumberInputProps = {
    /**
     * The size of the text input field (not the font size, just the input field itself), defaults to `sm`
     */
    variant?: SliderNumberInputSizes;
    /**
     * Label for the input field
     */
    label: string;
    /**
     * Programmatic name of the input field
     */
    name: string;
    /**
     * The hint text displayed below the input field
     */
    hint?: string;
    /**
     * The option to hide or display the label visually. The label content will still be present for screen readers while the label is hidden.
     */
    labelHidden?: boolean;
    /**
     * A string to be placed before the input field.
     */
    prefix?: string;
    /**
     * A string to be placed after the input field.
     */
    suffix?: string;
} & SVComponentWithRef<'input'>;
declare const _default: React.MemoExoticComponent<({ id, variant, name, label, hint, labelHidden, className, prefix, suffix, ref, ...args }: SliderNumberInputProps) => React.JSX.Element>;
export default _default;

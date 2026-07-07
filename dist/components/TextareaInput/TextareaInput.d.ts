import React from 'react';
import { SVComponentWithRef } from '../../types/shared';
export type TextareaInputProps = {
    /**
     * Label for the input field
     */
    label: string;
    /**
     * Programmatic name of the input field
     */
    name: string;
    /**
     * Placeholder text for the input field
     */
    placeholder?: string;
    /**
     * The hint text displayed below the input field
     */
    hint?: string;
    /**
     * The option to hide or display the label visually. The label content will still be present for screen readers while the label is hidden.
     */
    labelHidden?: boolean;
} & SVComponentWithRef<'textarea'>;
/**
 * The Textarea input component is a component that allows the user to enter text
 *
 * The accessibility of this component depends on the use of
 * unique `name` props, and the use of a `label` prop. Using the same
 * `name` prop for multiple inputs will cause the labels and
 * hint text to be read incorrectly by screen readers
 *
 * All native `textarea` props passed in will be applied to the `textarea` element
 */
declare const TextareaInput: ({ id, name, label, hint, placeholder, labelHidden, className, ref, ...args }: TextareaInputProps) => React.JSX.Element;
export default TextareaInput;

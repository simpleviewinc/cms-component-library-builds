import React from 'react';
import { SVComponentWithChildrenAndRef } from '../../types/shared';
export type CheckboxProps = {
    /**
     * Sets the aria-label text.
     */
    label: string;
    /**
     * Sets the size of the toggle.
     */
    variant?: 'sm' | 'lg';
    /**
     * Sets the label body text.
     */
    hint?: string;
    /**
     * Sets the checkbox as indeterminate.
     */
    indeterminate?: boolean;
} & SVComponentWithChildrenAndRef<'input'>;
/**
 * The Checkbox component renders a styled checkbox.
 *
 * _Note_: The `hint` prop is ignored if passing in `children`.
 */
declare const Checkbox: ({ variant, id, name, label, hint, defaultChecked, checked, disabled, indeterminate, className, onChange, children, ref, ...props }: CheckboxProps) => React.JSX.Element;
export default Checkbox;

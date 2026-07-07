import React from 'react';
import { SVComponentWithRef } from '../../types/shared';
export type InputToggleProps = {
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
} & SVComponentWithRef<'input'>;
declare const InputToggle: ({ variant, id, name, label, hint, defaultChecked, disabled, onClick, className, ref, ...props }: InputToggleProps) => React.JSX.Element;
export default InputToggle;

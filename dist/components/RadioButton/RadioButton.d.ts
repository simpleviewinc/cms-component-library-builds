import React from 'react';
import { SVComponentWithRef } from '../../types/shared';
import { ButtonProps } from '../Button';
export type RadioButtonProps = {
    /**
     * Sets the aria-label text.
     */
    label: string;
    /**
     * Sets the look of the radio button.
     */
    variant?: 'default' | 'button';
    /**
     * Sets the size of the radio button. The medium size is only viable with the `button` variant and will default to 'sm' if selected with the `default` variant.
     */
    sizeVariant?: 'sm' | 'md' | 'lg';
    /**
     * Sets the label body text. This will not show when the variant is `button`.
     */
    hint?: string;
    /**
     * Sets the look of the button uses as the radio button.
     */
    buttonVariant?: ButtonProps['variant'];
    /**
     * Sets a Font Awesome icon to be used as the start icon for the button uses as the radio button.
     */
    buttonStartIcon?: ButtonProps['startIcon'];
    /**
     * Sets a Font Awesome icon to be used as the end icon for the button uses as the radio button.
     */
    buttonEndIcon?: ButtonProps['endIcon'];
} & SVComponentWithRef<'input'>;
/**
 * The `RadioButton` component is intended to be used inside of a `RadioGroup` component.
 */
declare const RadioButton: ({ sizeVariant, variant, buttonVariant, buttonStartIcon, buttonEndIcon, id, name, label, hint, checked, value, disabled, className, ref, ...props }: RadioButtonProps) => React.JSX.Element;
export default RadioButton;

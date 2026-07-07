import React from 'react';
import { SVComponentWithChildrenAndRef } from '../../types/shared';
import { ButtonProps } from '../Button';
import { RadioButtonProps } from '../RadioButton';
export type RadioGroupProps = {
    /**
     * Sets the name for the group.
     */
    groupName: string;
    /**
     * Sets the look of the radio button.
     */
    variant?: RadioButtonProps['variant'];
    /**
     * Sets the size of the radio button. The medium size is only viable with the `button` variant and will default to 'sm' if selected with the `default` variant.
     */
    sizeVariant?: RadioButtonProps['sizeVariant'];
    /**
     * Sets the default radio button to be selected based off it's value.
     */
    defaultSelectionValue?: string;
    /**
     * Sets the look of the button uses as the radio button.
     */
    buttonVariant?: ButtonProps['variant'];
    /**
     * Allows the radio buttons to remove selections when the active radio button is clicked (will act like a toggle).
     */
    clearable?: boolean;
} & SVComponentWithChildrenAndRef;
/**
 * The `RadioGroup` component is intended to accept `RadioButton` components.
 */
declare const RadioGroup: ({ sizeVariant, variant, groupName, defaultSelectionValue, onChange, onClick, onKeyDown, buttonVariant, clearable, className, children, ref, ...props }: RadioGroupProps) => React.JSX.Element;
export default RadioGroup;

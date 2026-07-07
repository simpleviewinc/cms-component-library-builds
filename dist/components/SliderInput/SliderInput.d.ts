import React from 'react';
import { SVComponentWithRef } from '../../types/shared';
export type SliderInputProps = {
    /**
     * The size of the text input field (not the font size, just the input field itself), defaults to `sm`
     */
    variant?: 'none' | 'bottom' | 'top-floating';
    /**
     * Label for the input field
     */
    label: string;
    /**
     * The name attribute of the starting input element
     */
    startName: string;
    /**
     * The name attribute of the ending input element
     */
    endName: string;
    /**
     * The minimum value on the slider
     */
    min?: number | string;
    /**
     * The maximum value on the slider
     */
    max?: number | string;
    /**
     * The increment / decrement amount (or step size) between each selectable value on the slider
     */
    step?: number;
    /**
     * Character to append to the beginning of the slider properties. i.e. $
     */
    prefix?: string;
    /**
     * Character to append to the end of the slider properties. i.e. %
     */
    suffix?: string;
    /**
     * The hint text displayed below the input field
     */
    hint?: string;
    /**
     * The initial value of the first slider position
     */
    startingValue?: number;
    /**
     * The initial value of the second slider position
     */
    endingValue?: number;
    /**
     * The minimum distance between the two slider thumbs.
     */
    minGap?: number;
    /**
     * Sets the label to display or be screen reader only.
     */
    showLabel?: boolean;
    /**
     * Sets the starting value of the input in a controlled manner i.e. a stateful parent component. This will override the 'startingValue' property.
     */
    controlledStartingValue?: number;
    /**
     * Sets the ending value of the input in a controlled manner i.e. a stateful parent component This will override the 'endingValue' property.
     */
    controlledEndingValue?: number;
    /**
     * Show or hide the input fields for the max and min values.
     */
    showInputs?: boolean;
    /**
     * If `showInput` is set to true, this will display a label for the min input.
     */
    minInputText?: string;
    /**
     * If `showInput` is set to true, this will display a label for the max input.
     */
    maxInputText?: string;
    /**
     * A setState callback function to set the value of the first slider thumb.
     */
    setStartingValue?: React.Dispatch<React.SetStateAction<number>>;
    /**
     * A setState callback function to set the value of the second slider thumb.
     */
    setEndingValue?: React.Dispatch<React.SetStateAction<number>>;
} & SVComponentWithRef;
/**
 * Slider Inputs allow users to select a range of data points. They’re useful for dynamic filtering of data.
 *
 * All native `input` props passed in will be applied to the input element
 */
declare const SliderInput: ({ id, label, startName, endName, variant, min, max, startingValue, endingValue, prefix, suffix, hint, className, minGap, step, showLabel, controlledStartingValue, controlledEndingValue, showInputs, maxInputText, minInputText, setStartingValue, setEndingValue, ref, ...args }: SliderInputProps) => React.JSX.Element;
export default SliderInput;

import React, { memo } from 'react';
import { getClasses } from '../../../lib/componentLib';
import styles from './SliderNumberInput.module.css';
/**
 * the text input component is a component that allows the user to enter text
 *
 * The accessibility of this component depends on the use of
 * unique `name` props, and the use of a `label` prop. Using the same
 * `name` prop for multiple inputs will cause the labels and
 * hint text to be read incorrectly by screen readers
 *
 * All native `input` props passed in will be applied to the input element
 */
const SliderNumberInput = ({ id, variant = 'sm', name, label, hint, labelHidden, className = '', prefix, suffix, ref, ...args }) => {
    const classes = getClasses({
        classes: [
            'slider-number-input',
            suffix ? 'suffix' : '',
            prefix ? 'prefix' : '',
            variant,
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    return (React.createElement("div", { className: classes },
        React.createElement("label", { htmlFor: id, className: labelHidden ? 'sr-only' : '' }, label),
        React.createElement("div", { className: styles['input-wrapper'] },
            prefix && (React.createElement("span", { className: styles.prefix }, prefix)),
            React.createElement("input", { ref: ref, type: 'number', "aria-describedby": hint ? `${id}-hinttext` : undefined, id: id, name: name, ...args }),
            suffix && (React.createElement("span", { className: styles.suffix }, suffix))),
        !!hint && (React.createElement("span", { id: `${id}-hinttext`, className: styles.hint }, hint))));
};
export default memo(SliderNumberInput);

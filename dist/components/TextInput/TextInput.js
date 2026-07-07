import React from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import styles from './TextInput.module.css';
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
const TextInput = ({ id, variant = 'sm', name, label, hint, placeholder, labelHidden = false, className = '', ref, ...args }) => {
    const classes = getClasses({
        classes: [
            'text-input',
            variant,
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    if (process.env.NODE_ENV !== 'production') {
        if (!label) {
            // eslint-disable-next-line no-console
            console.error('You must provide a `label` prop to the TextInput component.');
        }
        if (!name) {
            // eslint-disable-next-line no-console
            console.error('You must provide a `name` prop to the TextInput component.');
        }
    }
    const NAME = name || `input-${Math.random()}`;
    const ID = id || NAME;
    return (React.createElement(ErrorBoundary, { name: 'TextInput' },
        React.createElement("div", { className: classes },
            React.createElement("label", { htmlFor: ID, className: labelHidden ? 'sr-only' : '' }, label),
            React.createElement("input", { ref: ref, type: 'text', "aria-describedby": hint ? `${ID}-hinttext` : undefined, placeholder: placeholder, id: ID, name: NAME, ...args }),
            !!hint && (React.createElement("span", { id: `${ID}-hinttext`, className: styles.hint }, hint)))));
};
export default TextInput;

import React from 'react';
import { getClasses } from '../../lib/componentLib';
import ErrorBoundary from '../ErrorBoundary';
import Button from '../Button';
import buttonStyles from '../Button/Button.module.css';
import styles from './RadioButton.module.css';
/**
 * The `RadioButton` component is intended to be used inside of a `RadioGroup` component.
 */
const RadioButton = ({ sizeVariant = 'sm', variant = 'default', buttonVariant = 'secondaryGray', buttonStartIcon, buttonEndIcon, id, name, label, hint, checked, value, disabled = false, className = '', ref, ...props }) => {
    const classes = getClasses({
        classes: [
            'radio',
            variant === 'default' && sizeVariant === 'md'
                ? 'sm'
                : sizeVariant,
            variant,
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    // handle possible bad data
    const radioId = id || name;
    if (process.env.NODE_ENV !== 'production') {
        if (checked === true && disabled === true) {
            // eslint-disable-next-line no-console
            console.warn(`Button ${id} is set as disable and as the defaultValue and may not be keyboard accessible.`);
        }
        if (!label) {
            // eslint-disable-next-line no-console
            console.warn(`You must provide a 'label' prop to the RadioButton component.`);
        }
    }
    const buttonSizes = {
        sm: 'small',
        md: 'medium',
        lg: 'large',
    };
    return (React.createElement(ErrorBoundary, { name: 'Radio Button' },
        React.createElement("div", { className: classes },
            React.createElement("span", { className: styles['radio-wrapper'] },
                React.createElement("input", { ref: ref, type: 'radio', id: radioId, className: styles['radio-root'], "aria-checked": checked, checked: checked, name: name, value: value, "data-state": checked ? 'on' : 'off', "aria-labelledby": `${radioId}-label`, "aria-describedby": variant !== 'button' && hint
                        ? `${radioId}-hinttext`
                        : undefined, disabled: disabled, ...props }),
                React.createElement("span", { className: styles['radio-thumb'], "data-state": checked ? 'on' : 'off' })),
            React.createElement("span", { className: styles.label },
                React.createElement("label", { htmlFor: radioId, id: `${radioId}-label` }, variant === 'default' ? (label) : (React.createElement(Button, { className: `${styles['label-as-button']} ${checked ? buttonStyles.active : ''}`, as: 'span', variant: buttonVariant, size: buttonSizes[sizeVariant], startIcon: buttonStartIcon, endIcon: buttonEndIcon, "aria-disabled": disabled }, label))),
                variant === 'default' && hint && (React.createElement("span", { className: styles['hint-text'], id: `${radioId}-hinttext` }, hint))))));
};
export default RadioButton;

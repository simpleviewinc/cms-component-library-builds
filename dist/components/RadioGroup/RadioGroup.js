import React, { useState, useEffect, cloneElement, isValidElement, } from 'react';
import { getClasses } from '../../lib/componentLib';
import ErrorBoundary from '../ErrorBoundary';
import styles from './RadioGroup.module.css';
/**
 * The `RadioGroup` component is intended to accept `RadioButton` components.
 */
const RadioGroup = ({ sizeVariant = 'sm', variant = 'default', groupName, defaultSelectionValue = '', onChange, onClick, onKeyDown, buttonVariant = 'secondaryGray', clearable = false, className = '', children, ref, ...props }) => {
    const classes = getClasses({
        classes: [
            'radio-group',
            variant,
            sizeVariant,
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    // handle possible bad data
    const radioName = groupName || `radio-input-${Math.random()}`;
    if (process.env.NODE_ENV !== 'production') {
        if (!groupName) {
            // eslint-disable-next-line no-console
            console.warn(`The RadioGroup component requires a name prop and was not provided one. The following name has been provided: ${radioName}.`);
        }
    }
    const [selectedButton, setSelectedButton] = useState(defaultSelectionValue);
    useEffect(() => {
        setSelectedButton(defaultSelectionValue);
    }, [defaultSelectionValue, setSelectedButton]);
    const handleButtonChange = (e) => {
        var _a;
        const selectedValue = ((_a = e.currentTarget) === null || _a === void 0 ? void 0 : _a.value) || e.target.value;
        setSelectedButton(selectedValue);
    };
    const handleButtonClick = (e) => {
        const clickedButton = e.target;
        if (clearable === true && (clickedButton === null || clickedButton === void 0 ? void 0 : clickedButton.checked) === true) {
            setSelectedButton('');
        }
    };
    const handleKeyDown = (e) => {
        const clickedButton = e.target;
        if (e.key === ' ' || e.key === 'Enter') {
            e.preventDefault();
            if (clearable === true && (clickedButton === null || clickedButton === void 0 ? void 0 : clickedButton.checked) === true) {
                setSelectedButton('');
            }
            else {
                setSelectedButton(clickedButton.value);
            }
        }
    };
    const clonedChildren = React.Children.map(children, (child) => {
        if (isValidElement(child)) {
            if (child.type === React.Fragment &&
                React.Children.count(child) === 1) {
                return React.Children.map(child.props.children, (c) => {
                    if (isValidElement(c)) {
                        return cloneElement(c, {
                            variant,
                            sizeVariant,
                            buttonVariant,
                            name: radioName,
                            checked: c.props.checked === true ||
                                c.props.value === selectedButton,
                            onClick: onClick || handleButtonClick,
                            onKeyDown: onKeyDown || handleKeyDown,
                            onChange: onChange || handleButtonChange,
                        });
                    }
                    return c;
                });
            }
            return cloneElement(child, {
                variant,
                sizeVariant,
                buttonVariant,
                name: radioName,
                checked: child.props.checked === true ||
                    child.props.value === selectedButton,
                onClick: onClick || handleButtonClick,
                onKeyDown: onKeyDown || handleKeyDown,
                onChange: onChange || handleButtonChange,
            });
        }
        return child;
    });
    return (React.createElement(ErrorBoundary, { name: 'Radio Group' },
        React.createElement("div", { ref: ref, className: classes, ...props, role: 'radiogroup' }, clonedChildren)));
};
export default RadioGroup;

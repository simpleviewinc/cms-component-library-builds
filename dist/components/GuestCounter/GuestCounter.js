import React, { useState } from 'react';
import { faClose, faUser } from '@fortawesome/pro-regular-svg-icons';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import Counter from '../Counter';
import { Text } from '../Text';
import Button from '../Button';
import Icon from '../Icon';
import { usePopover } from '../../hooks';
import styles from './GuestCounter.module.css';
/**
 * The GuestCounter component is a simple counter component that displays a number and allows the user to increment or decrement the number.
 */
const GuestCounter = ({ maxValue = 99, value = 1, onValueChange, className = '', popoverPositionArgs = undefined, ref, ...args }) => {
    const [popover, trigger, PopoverStyles, id] = usePopover(popoverPositionArgs !== undefined
        ? {
            ...popoverPositionArgs,
        }
        : {
            placement: {
                anchor: 'relative',
                position: 'bottom',
                alignment: 'end',
                gap: 12,
            },
        });
    const [valueState, setValueState] = useState(value);
    const classes = getClasses({
        classes: ['guest-counter', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    function handleClick(newValue) {
        setValueState(newValue);
        onValueChange === null || onValueChange === void 0 ? void 0 : onValueChange(newValue);
    }
    return (React.createElement(ErrorBoundary, { name: 'GuestCounter' },
        React.createElement("article", { ref: ref, className: classes, ...args },
            React.createElement(Button, { label: `Click to update number of guests. Currently ${valueState} ${valueState === 1 ? 'guest' : 'guests'}.`, variant: 'secondaryGray', className: styles['trigger-button'], ...trigger },
                React.createElement(Icon, { def: faUser, iconSize: 'sm', widthType: 'fixed' }),
                valueState),
            React.createElement("div", { ...popover, "aria-label": 'Guest counter' },
                React.createElement(PopoverStyles, null),
                React.createElement("div", { className: styles['popover-header'] },
                    React.createElement(Text, { variant: 'textMd', weight: 'medium' }, "Guests"),
                    React.createElement(Button, { className: styles['close-button'], size: 'medium', variant: 'secondaryGray', "aria-label": 'Close', popoverTarget: id },
                        React.createElement(Icon, { def: faClose, iconSize: 'md', widthType: 'fixed' }))),
                React.createElement(Counter, { minValue: 1, maxValue: maxValue, value: value, onValueChange: handleClick, allowDecimals: false, "aria-label": `Guest counter: ${valueState} guest${valueState !== 1 ? 's' : ''}`, "aria-relevant": 'all' }),
                React.createElement(Button, { className: styles['update-button'], label: 'Update', variant: 'secondaryGray', size: 'small', "data-popover-last-button": true, popoverTarget: id }, "Update")))));
};
export default GuestCounter;

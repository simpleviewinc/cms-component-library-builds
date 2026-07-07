import React, { useEffect, useState } from 'react';
import { faMinus, faPlus } from '@fortawesome/pro-solid-svg-icons';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import TextInput from '../TextInput';
import Button from '../Button';
import styles from './Counter.module.css';
/**
 * A component that displays a counter.
 */
const Counter = ({ minValue: minProp = 0, maxValue: maxProp = 99, value: valueProp = 1, onValueChange, allowDecimals = false, className = '', ref, ...args }) => {
    var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k;
    const classes = getClasses({
        classes: ['counter', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    let max = maxProp;
    let value = valueProp;
    let min = minProp;
    if (allowDecimals !== true) {
        if (maxProp % 1 !== 0) {
            const wholeValue = Math.round(maxProp);
            if (typeof process !== 'undefined' &&
                ((_a = process.env) === null || _a === void 0 ? void 0 : _a.NODE_ENV) !== 'production') {
                // eslint-disable-next-line no-console
                console.warn(`Counter: Max number must not include decimals. ${maxProp} will be rounded to ${wholeValue}`);
            }
            max = wholeValue;
        }
        if (minProp % 1 !== 0) {
            const wholeValue = Math.round(minProp);
            if (typeof process !== 'undefined' &&
                ((_b = process.env) === null || _b === void 0 ? void 0 : _b.NODE_ENV) !== 'production') {
                // eslint-disable-next-line no-console
                console.warn(`Counter: Min number must not include decimals. ${minProp} will be rounded to ${wholeValue}`);
            }
            min = wholeValue;
        }
        if (+valueProp % 1 !== 0) {
            const wholeValue = Math.round(+valueProp);
            if (typeof process !== 'undefined' &&
                ((_c = process.env) === null || _c === void 0 ? void 0 : _c.NODE_ENV) !== 'production') {
                // eslint-disable-next-line no-console
                console.warn(`Counter: Number must not include decimals. ${valueProp} will be rounded to ${wholeValue}`);
            }
            value = wholeValue;
        }
    }
    if (maxProp) {
        if (typeof maxProp !== 'number') {
            if (typeof process !== 'undefined' &&
                ((_d = process.env) === null || _d === void 0 ? void 0 : _d.NODE_ENV) !== 'production') {
                // eslint-disable-next-line no-console
                console.warn(`Counter: Invalid number: ${maxProp}. max prop must be a number`);
            }
            max = 99;
        }
        if (maxProp < minProp) {
            if (typeof process !== 'undefined' &&
                ((_e = process.env) === null || _e === void 0 ? void 0 : _e.NODE_ENV) !== 'production') {
                // eslint-disable-next-line no-console
                console.warn(`Counter: Invalid number: ${maxProp}. Max prop must be more than ${minProp}.`);
            }
            max = min + 1;
        }
    }
    if (minProp) {
        if (typeof minProp !== 'number') {
            if (typeof process !== 'undefined' &&
                ((_f = process.env) === null || _f === void 0 ? void 0 : _f.NODE_ENV) !== 'production') {
                // eslint-disable-next-line no-console
                console.warn(`Counter: Invalid number: ${minProp}. Max must be a number`);
            }
            min = 0;
        }
        if (minProp < 0) {
            if (typeof process !== 'undefined' &&
                ((_g = process.env) === null || _g === void 0 ? void 0 : _g.NODE_ENV) !== 'production') {
                // eslint-disable-next-line no-console
                console.warn(`Counter: Invalid number: ${minProp}. Min must be at least 0`);
            }
            min = 0;
        }
    }
    if (valueProp) {
        if (typeof valueProp !== 'number' && Number.isNaN(+valueProp)) {
            if (typeof process !== 'undefined' &&
                ((_h = process.env) === null || _h === void 0 ? void 0 : _h.NODE_ENV) !== 'production') {
                // eslint-disable-next-line no-console
                console.warn(`Counter: Invalid number: ${valueProp}. value prop must be a number`);
            }
            value = min;
        }
        if (+valueProp < minProp) {
            if (typeof process !== 'undefined' &&
                ((_j = process.env) === null || _j === void 0 ? void 0 : _j.NODE_ENV) !== 'production') {
                // eslint-disable-next-line no-console
                console.warn(`Counter: Invalid number: ${valueProp}. value prop must be more than 0`);
            }
            value = min;
        }
        else if (+valueProp > maxProp) {
            if (typeof process !== 'undefined' &&
                ((_k = process.env) === null || _k === void 0 ? void 0 : _k.NODE_ENV) !== 'production') {
                // eslint-disable-next-line no-console
                console.warn(`Counter: Invalid number: ${valueProp}. value prop must be less than max prop:${maxProp}`);
            }
            value = max;
        }
    }
    const [valueState, setValueState] = useState(value);
    const [maxState, setMaxState] = useState(max);
    const [minState, setMinState] = useState(min);
    useEffect(() => {
        if (value === undefined ||
            max === undefined ||
            min === undefined)
            return;
        setValueState(value);
        setMaxState(max);
        setMinState(min);
    }, [value, max, min]);
    function handleInput(event) {
        const input = event.target;
        if (Number.isNaN(Number(input.value)) ||
            +input.value < minState)
            input.value = valueState.toString() || minState.toString();
        if (+input.value >= maxState)
            input.value = maxState.toString();
        let finalValue = input.value;
        if (!allowDecimals) {
            finalValue = Math.round(+input.value).toString();
        }
        setValueState(finalValue);
        onValueChange === null || onValueChange === void 0 ? void 0 : onValueChange(+finalValue);
    }
    function handleFocus(event) {
        const input = event.target;
        input.value = '';
    }
    function handleBlur(event) {
        const input = event.target;
        if (input.value === '' || Number.isNaN(Number(input.value))) {
            input.value = valueState.toString() || minState.toString();
        }
        if (!allowDecimals) {
            setValueState(Math.round(+input.value).toString());
            onValueChange === null || onValueChange === void 0 ? void 0 : onValueChange(Math.round(+input.value));
        }
        else {
            onValueChange === null || onValueChange === void 0 ? void 0 : onValueChange(+input.value);
        }
    }
    return (React.createElement(ErrorBoundary, { name: 'Counter' },
        React.createElement("div", { ref: ref, className: classes, ...args },
            React.createElement(Button, { label: 'Minus button', startIcon: {
                    def: faMinus,
                    widthType: 'fixed',
                }, variant: 'primary', onClick: () => {
                    if (Number.isNaN(Number(valueState)))
                        return;
                    setValueState((curr) => +curr - 1);
                    onValueChange === null || onValueChange === void 0 ? void 0 : onValueChange(+valueState - 1);
                }, disabled: +valueState <= minState }),
            React.createElement(TextInput, { labelHidden: true, name: 'counter-input', label: `${valueState}`, value: valueState, onChange: (e) => handleInput(e), onFocus: (e) => handleFocus(e), onBlur: (e) => handleBlur(e), type: 'number', min: minState.toString(), max: maxState.toString(), "aria-live": 'polite', "aria-relevant": 'all' }),
            React.createElement(Button, { label: 'Plus button', startIcon: {
                    def: faPlus,
                    widthType: 'fixed',
                }, variant: 'primary', onClick: () => {
                    if (Number.isNaN(Number(valueState)))
                        return;
                    setValueState((curr) => +curr + 1);
                    onValueChange === null || onValueChange === void 0 ? void 0 : onValueChange(+valueState + 1);
                }, disabled: +valueState >= maxState }))));
};
export default Counter;

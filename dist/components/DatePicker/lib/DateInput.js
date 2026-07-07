import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import styles from './DateInput.module.css';
/**
 * The date input component allows users to pick a date by typing in the input.
 */
const DateInput = ({ id, date, label, name, setDate = () => { }, defaultTime, size = 'sm', className = '', ref, ...args }) => {
    var _a;
    const classes = getClasses({
        classes: [
            'date-input',
            size,
            date ? 'filled' : '',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    if (process.env.NODE_ENV !== 'production') {
        if (!label) {
            // eslint-disable-next-line no-console
            console.error('You must provide a `label` prop to the DateInput component.');
        }
        if (!name) {
            // eslint-disable-next-line no-console
            console.error('You must provide a `name` prop to the DateInput component.');
        }
    }
    const [dateValue, setDateValue] = React.useState((_a = date === null || date === void 0 ? void 0 : date.split('T')) === null || _a === void 0 ? void 0 : _a[0]);
    const fallbackId = React.useId();
    const ID = id || fallbackId;
    const NAME = name || ID;
    const sanitizedArgs = { ...args };
    // @ts-expect-error `input.type` omitted from type definition
    delete sanitizedArgs.type;
    // We never change the time, get it once and keep it.
    // We are using UTC internally for consistency, then
    // convert back to local time before displaying.
    const time = React.useCallback(() => {
        var _a, _b;
        if (defaultTime) {
            try {
                // eslint-disable-next-line no-new
                new Date(`${new Date().toISOString().split('T')[0]}T${defaultTime}`).toISOString();
                return defaultTime;
            }
            catch (_e) {
                if (typeof process !== 'undefined' &&
                    ((_a = process.env) === null || _a === void 0 ? void 0 : _a.NODE_ENV) !== 'production') {
                    // eslint-disable-next-line no-console
                    console.warn(`DatePicker: Calendar: Invalid defaultTime: ${defaultTime}`);
                }
            }
        }
        return (((_b = date === null || date === void 0 ? void 0 : date.split('T')) === null || _b === void 0 ? void 0 : _b[1]) ||
            new Date().toISOString().split('T')[1]);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [defaultTime]);
    const inputRef = React.useRef(null);
    React.useImperativeHandle(ref, () => inputRef.current);
    const prevDate = React.useRef(date);
    const prevDateValue = React.useRef(dateValue);
    React.useEffect(() => {
        var _a;
        if (!inputRef.current)
            return () => { };
        const input = inputRef.current;
        if (prevDateValue.current !== dateValue) {
            const newDate = `${dateValue}T${time()}`;
            try {
                const d = new Date(newDate);
                if (d instanceof Date &&
                    !Number.isNaN(d.getTime()) &&
                    d.toISOString().split('T')[0] ===
                        newDate.split('T')[0]) {
                    setDate(newDate);
                }
            }
            catch (_e) {
                setDate(undefined);
            }
        }
        else if (prevDate.current !== date) {
            input.value = ((_a = date === null || date === void 0 ? void 0 : date.split('T')) === null || _a === void 0 ? void 0 : _a[0]) || '';
        }
        prevDate.current = date;
        prevDateValue.current = dateValue;
        function onBlur() {
            var _a;
            input.value = ((_a = date === null || date === void 0 ? void 0 : date.split('T')) === null || _a === void 0 ? void 0 : _a[0]) || '';
        }
        input.addEventListener('blur', onBlur);
        return () => {
            input.removeEventListener('blur', onBlur);
        };
    }, [dateValue, time, setDate, date, setDateValue, inputRef]);
    return (React.createElement("label", { htmlFor: ID },
        React.createElement("span", { className: 'sr-only' }, label),
        React.createElement("input", { id: ID, type: 'date', ref: inputRef, name: NAME, className: classes, defaultValue: dateValue, onChange: (e) => setDateValue(e.target.value), ...sanitizedArgs })));
};
export default DateInput;

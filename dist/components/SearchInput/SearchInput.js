import React, { useState } from 'react';
import { faSearch, faXmark } from '@fortawesome/pro-regular-svg-icons';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import Icon from '../Icon';
import styles from './SearchInput.module.css';
/**
 * The search input component is a component that allows the user to enter text
 *
 * The accessibility of this component depends on the use of
 * unique `name` props, and the use of a `label` prop. Using the same
 * `name` prop for multiple inputs will cause the labels and
 * hint text to be read incorrectly by screen readers
 *
 * All native `input` props passed in will be applied to the input element
 */
const SearchInput = ({ id, name, label, hint, placeholder, labelHidden = false, showSearchSubmitButton = false, className = '', value: argsValue = undefined, defaultValue, onChange, ref, ...otherProps }) => {
    const inputRef = React.useRef(null);
    React.useImperativeHandle(ref, () => inputRef.current);
    const [inputValue, setInputValue] = useState(String(argsValue || defaultValue || ''));
    const disableSearchSubmitButton = inputValue === undefined || inputValue === '';
    const classes = getClasses({
        classes: [
            'search-input',
            showSearchSubmitButton ? 'with-search-submit-button' : '',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    if (process.env.NODE_ENV !== 'production') {
        if (!label) {
            // eslint-disable-next-line no-console
            console.error('You must provide a `label` prop to the SearchInput component.');
        }
        if (!name) {
            // eslint-disable-next-line no-console
            console.error('You must provide a `name` prop to the SearchInput component.');
        }
    }
    const NAME = name || `input-${Math.random()}`;
    const ID = id || NAME;
    function handleInput(event) {
        const { target } = event;
        if (!target)
            return;
        setInputValue(target.value);
    }
    function handleClearInput() {
        var _a;
        const newValue = '';
        if (!inputRef.current) {
            setInputValue(newValue);
            return;
        }
        if (showSearchSubmitButton) {
            setInputValue(newValue);
            inputRef.current.focus();
            return;
        }
        const desc = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(inputRef.current), 'value');
        (_a = desc === null || desc === void 0 ? void 0 : desc.set) === null || _a === void 0 ? void 0 : _a.call(inputRef.current, newValue);
        inputRef.current.dispatchEvent(new Event('input', { bubbles: true }));
        inputRef.current.focus();
    }
    const prevArgsValue = React.useRef(argsValue);
    React.useEffect(() => {
        if (prevArgsValue.current !== argsValue) {
            setInputValue(String(argsValue || ''));
            prevArgsValue.current = argsValue;
        }
    }, [argsValue]);
    return (React.createElement(ErrorBoundary, { name: 'SearchInput' },
        React.createElement("div", { className: classes },
            React.createElement("label", { htmlFor: ID, className: labelHidden ? 'sr-only' : '' }, label),
            React.createElement("div", { className: styles['input-wrapper'] },
                React.createElement("div", { className: styles['icon-wrapper'] },
                    !showSearchSubmitButton && (React.createElement(Icon, { def: faSearch, iconSize: 'md', widthType: 'fixed', className: styles.icon, "aria-hidden": 'true' })),
                    React.createElement("input", { ref: inputRef, type: 'text', "aria-describedby": hint ? `${ID}-hinttext` : undefined, placeholder: placeholder, id: ID, name: NAME, value: inputValue, onChange: (e) => {
                            handleInput(e);
                            onChange === null || onChange === void 0 ? void 0 : onChange(e);
                        }, ...otherProps }),
                    React.createElement("button", { className: `${styles['cancel-button']}${inputValue.length
                            ? ` ${styles.active}`
                            : ''}`, type: 'button', "aria-label": 'clear search input', "aria-controls": ID, onClick: handleClearInput },
                        React.createElement(Icon, { def: faXmark, iconSize: 'lg', "aria-hidden": 'true' }))),
                showSearchSubmitButton && (React.createElement("button", { className: styles['search-submit-button'], type: 'submit', "aria-label": 'submit search', disabled: disableSearchSubmitButton },
                    React.createElement(Icon, { def: faSearch, iconSize: 'md', widthType: 'fixed', className: styles['search-submit-icon'], "aria-hidden": 'true' })))),
            !!hint && (React.createElement("span", { id: `${ID}-hinttext`, className: styles.hint }, hint)))));
};
export default SearchInput;

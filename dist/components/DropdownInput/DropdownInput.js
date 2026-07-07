import React from 'react';
import { faAngleDown, faAngleUp, faCheck, faTimes, } from '@fortawesome/pro-solid-svg-icons';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import Icon from '../Icon';
import styles from './DropdownInput.module.css';
/**
 * The `DropdownInput` component allows users to select one option from a list.
 */
const DropdownInput = ({ id, label, name, options, hint, placeholder, defaultValue, disabled, isClearable = false, labelHidden = false, className = '', ref, ...args }) => {
    var _a, _b;
    const classes = getClasses({
        classes: ['dropdown-input', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    if (process.env.NODE_ENV !== 'production') {
        /* eslint-disable no-console */
        if (!label) {
            console.error('You must provide a `label` prop to the TextInput component.');
        }
        if (!name) {
            console.error('You must provide a `name` prop to the TextInput component.');
        }
        if (!options || !options.length) {
            console.error('You must provide an `options` prop to the TextInput component.');
        }
        /* eslint-enable no-console */
    }
    const NAME = name || `input-${Math.random()}`;
    const fallbackID = React.useId();
    const ID = id || fallbackID;
    const optionsButtonRef = React.useRef(null);
    const clearButtonRef = React.useRef(null);
    const optionsRef = React.useRef(null);
    const searchElRef = React.useRef(null);
    const selectElRef = React.useRef(null);
    React.useImperativeHandle(ref, () => selectElRef.current);
    const [clearStatus, setClearStatus] = React.useState(null); // announcement for screen readers
    const [visible, setVisible] = React.useState(options);
    const [isOpen, setIsOpen] = React.useState(false);
    const [activeOption, setActive] = React.useState(undefined);
    const triggerChangeEvent = React.useCallback((input, value) => {
        var _a;
        const desc = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(input), 'value');
        (_a = desc === null || desc === void 0 ? void 0 : desc.set) === null || _a === void 0 ? void 0 : _a.call(input, value || '');
        input.dispatchEvent(new Event('input', { bubbles: true }));
    }, []);
    React.useEffect(() => {
        if (defaultValue &&
            selectElRef.current &&
            searchElRef.current) {
            const defaultOption = options.find((option) => option.value === defaultValue);
            selectElRef.current.value = String(defaultValue);
            searchElRef.current.value = (defaultOption === null || defaultOption === void 0 ? void 0 : defaultOption.label) || '';
            setActive((defaultOption === null || defaultOption === void 0 ? void 0 : defaultOption.value) || '');
        }
    }, [defaultValue, selectElRef, searchElRef, options]);
    const openOptionsMenu = React.useCallback(() => {
        var _a;
        if (disabled)
            return;
        if (optionsRef.current && typeof window !== 'undefined') {
            if ((_a = selectElRef.current) === null || _a === void 0 ? void 0 : _a.value) {
                setTimeout(() => {
                    var _a, _b, _c, _d;
                    setActive((_a = selectElRef.current) === null || _a === void 0 ? void 0 : _a.value);
                    (_d = (_b = optionsRef.current) === null || _b === void 0 ? void 0 : _b.querySelector(`#${ID.replaceAll(':', '\\:')}-option-${(_c = selectElRef.current) === null || _c === void 0 ? void 0 : _c.value}`)) === null || _d === void 0 ? void 0 : _d.scrollIntoView({
                        block: 'nearest',
                        behavior: 'smooth',
                    });
                }, 5);
            }
            else {
                setTimeout(() => {
                    var _a, _b, _c;
                    (_c = (_b = (_a = optionsRef.current) === null || _a === void 0 ? void 0 : _a.firstChild) === null || _b === void 0 ? void 0 : _b.scrollIntoView) === null || _c === void 0 ? void 0 : _c.call(_b, {
                        block: 'nearest',
                        behavior: 'smooth',
                    });
                }, 5);
            }
        }
        setIsOpen(true);
        if (selectElRef.current && !activeOption) {
            selectElRef.current.value = '';
        }
        if (searchElRef.current) {
            searchElRef.current.value = '';
        }
        setVisible(options);
        setActive(options[0].value);
    }, [
        ID,
        options,
        activeOption,
        optionsRef,
        searchElRef,
        selectElRef,
        setVisible,
        setActive,
        disabled,
    ]);
    const closeOptionsMenu = React.useCallback(() => {
        var _a;
        setIsOpen(false);
        if (searchElRef.current && selectElRef.current) {
            const selectedLabel = (_a = options.find((option) => { var _a; return option.value === ((_a = selectElRef.current) === null || _a === void 0 ? void 0 : _a.value); })) === null || _a === void 0 ? void 0 : _a.label;
            searchElRef.current.value = selectedLabel || '';
        }
    }, [searchElRef, selectElRef, options]);
    const handleSearch = React.useCallback(() => {
        var _a;
        if (searchElRef.current) {
            const query = searchElRef.current.value;
            if (query === '') {
                setVisible(options);
                return;
            }
            const filtered = options.filter((option) => option.label
                .toLowerCase()
                .includes(query.toLowerCase()));
            setVisible(filtered);
            setActive((_a = filtered[0]) === null || _a === void 0 ? void 0 : _a.value);
        }
    }, [searchElRef, options]);
    const setSelection = React.useCallback((val) => {
        closeOptionsMenu();
        if (selectElRef.current) {
            triggerChangeEvent(selectElRef.current, val.value);
            selectElRef.current.value = val.value;
        }
        if (searchElRef.current) {
            searchElRef.current.value = val.label;
        }
        setClearStatus(null);
    }, [closeOptionsMenu, triggerChangeEvent]);
    const traverseOptions = React.useCallback((direction) => {
        var _a;
        let newActive = activeOption;
        if (!visible.length) {
            return;
        }
        const index = visible.findIndex((option) => option.value === activeOption);
        if (index === -1) {
            newActive = visible[0].value;
        }
        else {
            switch (direction) {
                case 'up':
                    if (index > 0) {
                        newActive = visible[index - 1].value;
                    }
                    break;
                case 'down':
                    if (index < visible.length - 1) {
                        newActive = visible[index + 1].value;
                    }
                    break;
                default:
                    break;
            }
        }
        if (typeof window !== 'undefined' && optionsRef.current) {
            (_a = optionsRef.current
                .querySelector(`#${ID.replaceAll(':', '\\:')}-option-${newActive}`)) === null || _a === void 0 ? void 0 : _a.scrollIntoView({
                block: 'nearest',
                behavior: 'smooth',
            });
        }
        setActive(newActive);
    }, [ID, visible, activeOption, setActive]);
    const handleClearInput = React.useCallback((e) => {
        const mouseClick = e;
        if (mouseClick.type === 'click') {
            e.preventDefault();
        }
        setActive(undefined);
        setVisible(options);
        if (searchElRef.current) {
            searchElRef.current.value = '';
        }
        if (selectElRef.current) {
            triggerChangeEvent(selectElRef.current);
            selectElRef.current.value = '';
        }
        setClearStatus('selection cleared');
    }, [options, triggerChangeEvent]);
    const handleInputKeyDown = React.useCallback((e) => {
        var _a, _b;
        const targetElement = e.target;
        switch (e.key) {
            case 'Tab':
                closeOptionsMenu();
                break;
            case 'Escape':
                e.preventDefault();
                closeOptionsMenu();
                break;
            case 'Enter':
                e.preventDefault();
                if (isOpen &&
                    activeOption &&
                    targetElement.ariaLabel !== 'Clear Selected') {
                    const opt = options.find((o) => o.value === activeOption);
                    if (opt)
                        setSelection(opt);
                }
                else if (isClearable &&
                    targetElement.ariaLabel === 'Clear Selected') {
                    const keyboardEvent = e;
                    handleClearInput(keyboardEvent);
                    (_a = searchElRef.current) === null || _a === void 0 ? void 0 : _a.focus();
                }
                break;
            case ' ': // Space
                if (isClearable &&
                    targetElement.ariaLabel === 'Clear Selected') {
                    const keyboardEvent = e;
                    handleClearInput(keyboardEvent);
                    (_b = searchElRef.current) === null || _b === void 0 ? void 0 : _b.focus();
                }
                break;
            case 'ArrowDown':
                e.preventDefault();
                if (!isOpen) {
                    if (isClearable && searchElRef.current) {
                        searchElRef.current.focus();
                    }
                    openOptionsMenu();
                    return;
                }
                traverseOptions('down');
                break;
            case 'ArrowUp':
                if (isOpen) {
                    e.preventDefault();
                    traverseOptions('up');
                }
                break;
            default:
                break;
        }
    }, [
        options,
        isOpen,
        isClearable,
        traverseOptions,
        setSelection,
        activeOption,
        openOptionsMenu,
        closeOptionsMenu,
        handleClearInput,
    ]);
    React.useEffect(() => {
        const handleClickOutside = (e) => {
            var _a, _b, _c;
            if (!((_a = searchElRef.current) === null || _a === void 0 ? void 0 : _a.contains(e.target)) &&
                !((_b = optionsRef.current) === null || _b === void 0 ? void 0 : _b.contains(e.target)) &&
                !((_c = optionsButtonRef.current) === null || _c === void 0 ? void 0 : _c.contains(e.target))) {
                closeOptionsMenu();
                setClearStatus(null);
            }
        };
        const cleanup = () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
        if (!searchElRef.current ||
            !selectElRef.current ||
            !optionsRef.current ||
            !optionsButtonRef.current)
            return cleanup;
        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }
        return cleanup;
    }, [
        isOpen,
        searchElRef,
        selectElRef,
        optionsButtonRef,
        optionsRef,
        closeOptionsMenu,
    ]);
    return (React.createElement(ErrorBoundary, { name: 'DropdownInput' },
        React.createElement("input", { hidden: true, type: 'text', "aria-hidden": 'true', "data-testid": 'dropdown-input-selectfield', id: ID, name: NAME, disabled: disabled, ref: selectElRef, ...args }),
        React.createElement("div", { className: classes },
            React.createElement("label", { className: labelHidden ? 'sr-only' : '', htmlFor: `${ID}-search`, id: `${ID}-search-label` }, label),
            React.createElement("div", { className: styles['search-wrapper'] },
                React.createElement("input", { className: isOpen ? styles.expanded : '', ref: searchElRef, type: 'text', id: `${ID}-search`, name: `${NAME}-search`, placeholder: placeholder, disabled: disabled, role: 'combobox', list: `${ID}-options`, "aria-controls": `${ID}-options`, "aria-owns": `${ID}-options`, "aria-expanded": isOpen, "aria-autocomplete": 'list', "aria-activedescendant": isOpen && activeOption
                        ? `${ID}-option-${activeOption}`
                        : '', autoComplete: 'off', "aria-labelledby": `${ID}-search-label`, "aria-describedby": hint ? `${ID}-hinttext` : undefined, "aria-live": 'polite', "aria-relevant": 'all', onChange: (e) => {
                        const val = e.target.value;
                        if (!isOpen)
                            openOptionsMenu();
                        if (val && searchElRef.current) {
                            searchElRef.current.value = val;
                        }
                        handleSearch();
                    }, onKeyDown: handleInputKeyDown }),
                clearStatus && (React.createElement("span", { className: 'sr-only' }, clearStatus)),
                React.createElement("span", { className: `${styles['select-buttons']} ${disabled
                        ? styles['select-buttons-disabled']
                        : ''}` },
                    isClearable &&
                        ((_a = selectElRef.current) === null || _a === void 0 ? void 0 : _a.value) !== '' &&
                        ((_b = selectElRef.current) === null || _b === void 0 ? void 0 : _b.value) !==
                            undefined && (React.createElement(React.Fragment, null,
                        React.createElement("button", { ref: clearButtonRef, className: styles['clear-button'], tabIndex: 0, disabled: disabled, "aria-label": 'Clear Selected', onClick: (e) => {
                                handleClearInput(e);
                            }, onKeyDown: (e) => {
                                handleInputKeyDown(e);
                            } },
                            React.createElement(Icon, { def: faTimes, widthType: 'inherit', iconSize: 'sm' })),
                        React.createElement("span", { className: styles['button-line-break'] }))),
                    React.createElement("button", { ref: optionsButtonRef, className: styles['search-button'], tabIndex: -1, "aria-hidden": 'true', disabled: disabled, onClick: isOpen
                            ? closeOptionsMenu
                            : openOptionsMenu },
                        React.createElement(Icon, { def: isOpen ? faAngleUp : faAngleDown, widthType: 'inherit', iconSize: 'sm' })))),
            React.createElement("div", { className: styles['options-cont'] },
                React.createElement("ul", { ref: optionsRef, "aria-hidden": !isOpen, className: `${styles.options} ${isOpen ? styles.open : ''}`, role: 'listbox', id: `${ID}-options` }, visible.map((option) => {
                    var _a, _b, _c;
                    return (React.createElement("li", { className: `${styles.option} ${activeOption === option.value
                            ? styles.active
                            : ''}`, id: `${ID}-option-${option.value}`, key: option.value, role: 'option', "aria-selected": ((_a = selectElRef.current) === null || _a === void 0 ? void 0 : _a.value) ===
                            option.value, "aria-label": ((_b = selectElRef.current) === null || _b === void 0 ? void 0 : _b.value) ===
                            option.value
                            ? `${option.label} selected`
                            : option.label, onMouseEnter: () => setActive(option.value), onClick: () => {
                            setSelection(option);
                            closeOptionsMenu();
                        } },
                        option.label,
                        ((_c = selectElRef.current) === null || _c === void 0 ? void 0 : _c.value) ===
                            option.value ? (React.createElement("span", { className: styles.check },
                            React.createElement(Icon, { def: faCheck, widthType: 'fixed', iconSize: 'sm' }))) : null));
                }))),
            !!hint && (React.createElement("span", { id: `${ID}-hinttext`, className: styles.hint }, hint)))));
};
export default DropdownInput;

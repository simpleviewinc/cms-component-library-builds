import React from 'react';
import { getClasses } from '../../lib/componentLib';
import { useToggle } from '../../hooks';
import { CheckBoxCheckedIcon, CheckBoxIndeterminateIcon, } from './CheckboxIcon';
import ErrorBoundary from '../ErrorBoundary';
import styles from './Checkbox.module.css';
/**
 * The Checkbox component renders a styled checkbox.
 *
 * _Note_: The `hint` prop is ignored if passing in `children`.
 */
const Checkbox = ({ variant = 'sm', id, name, label, hint, defaultChecked = false, checked = false, disabled = false, indeterminate = false, className = '', onChange, children, ref, ...props }) => {
    const classes = getClasses({
        classes: [
            'checkbox',
            variant,
            indeterminate ? 'indeterminate' : '',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    let defaultValue = false;
    if (typeof checked === 'boolean') {
        defaultValue = checked;
    }
    else if (typeof defaultChecked === 'boolean') {
        defaultValue = defaultChecked;
    }
    const [toggleState, toggle] = useToggle(defaultValue);
    const prevChecked = React.useRef(checked);
    React.useEffect(() => {
        if (prevChecked.current !== checked &&
            checked !== toggleState) {
            prevChecked.current = checked;
            toggle();
        }
    }, [checked, toggle, toggleState]);
    // handle possible bad data
    const checkboxId = id || name;
    if (process.env.NODE_ENV !== 'production') {
        if (!label) {
            // eslint-disable-next-line no-console
            console.warn(`Checkbox: You must provide a 'label' prop to the Checkbox component.`);
        }
        if (!!hint && !!children) {
            // eslint-disable-next-line no-console
            console.warn(`Checkbox: 'hint' will not be shown if 'children' provided.`);
        }
    }
    const handleToggle = (e) => {
        onChange === null || onChange === void 0 ? void 0 : onChange(e);
        toggle();
    };
    const renderCheckboxIcon = () => {
        if (indeterminate === true) {
            return (React.createElement(CheckBoxIndeterminateIcon, { size: variant, disabled: disabled }));
        }
        if (toggleState === true) {
            return (React.createElement(CheckBoxCheckedIcon, { size: variant, disabled: disabled }));
        }
        return null;
    };
    return (React.createElement(ErrorBoundary, { name: 'Checkbox' },
        React.createElement("div", { className: classes },
            React.createElement("span", { className: styles['checkbox-wrapper'] },
                React.createElement("input", { ref: ref, type: 'checkbox', id: checkboxId, className: styles['checkbox-root'], "aria-checked": indeterminate ? 'mixed' : toggleState, checked: toggleState, onChange: handleToggle, name: name, "data-state": toggleState ? 'on' : 'off', "aria-labelledby": children
                        ? `${name}-label ${name}-sr-label`
                        : `${name}-label`, "aria-describedby": hint ? `${name}-hinttext` : undefined, disabled: disabled, ...props }),
                React.createElement("span", { className: styles['checkbox-thumb'], "data-state": toggleState || indeterminate ? 'on' : 'off', style: {} }, renderCheckboxIcon())),
            React.createElement("span", { className: styles.label },
                children ? (React.createElement(React.Fragment, null,
                    React.createElement("label", { className: styles.children, htmlFor: checkboxId, id: `${name}-label` }, children),
                    React.createElement("span", { id: `${name}-sr-label`, className: children ? 'sr-only' : '' }, label))) : (React.createElement("label", { htmlFor: checkboxId, id: `${name}-label`, className: children ? 'sr-only' : '' }, label)),
                !!hint && !children && (React.createElement("span", { className: styles['hint-text'], id: `${name}-hinttext` }, hint))))));
};
export default Checkbox;

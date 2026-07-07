import React from 'react';
import { getClasses } from '../../lib/componentLib';
import styles from './LightboxButton.module.css';
/**
 * Lightbox Button is the button that should be used in conjunction with the Lightbox suite. It is set to handle keyboard accessibility for dialogs.
 */
const LightboxButton = ({ isOpen, setIsOpen, customButton, className = '', children, ref, ...args }) => {
    const ariaLabel = (args === null || args === void 0 ? void 0 : args['aria-label']) || 'Open Lightbox Popup';
    const sanitizedArgs = { ...args };
    delete sanitizedArgs['aria-label'];
    const classes = getClasses({
        classes: [
            'lightbox-button',
            isOpen ? 'open' : '',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    function handlePopup(event, usedKeyboard) {
        event.preventDefault();
        if (usedKeyboard) {
            setIsOpen([true, usedKeyboard]);
        }
        else {
            setIsOpen(true);
        }
    }
    function handlePopupWithKeyboard(event) {
        event.preventDefault();
        const usedKeyboard = true;
        handlePopup(event, usedKeyboard);
    }
    const buttonProps = {
        ref,
        className: classes,
        ...sanitizedArgs,
        'aria-label': ariaLabel,
        onClickCapture: (event) => handlePopup(event),
        tabIndex: 0,
        onKeyDown: (event) => {
            if (event.key === 'Enter' ||
                event.key === 'Space' ||
                event.code === 'Enter' ||
                event.code === 'Space') {
                handlePopupWithKeyboard(event);
            }
        },
    };
    return customButton ? (React.cloneElement(customButton, buttonProps, ...React.Children.toArray(children))) : (React.createElement("button", { ...buttonProps }, children));
};
export default LightboxButton;

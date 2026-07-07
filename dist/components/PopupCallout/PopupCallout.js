import React, { useState, useRef, useEffect, useCallback, useId, } from 'react';
import { faXmark } from '@fortawesome/pro-solid-svg-icons';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import Button from '../Button';
import Link from '../Link';
import { useCookies } from '../../hooks';
import Icon from '../Icon';
import Image from '../Image';
import { Text } from '../Text';
import TextInput from '../TextInput';
import styles from './PopupCallout.module.css';
/**
 * A callout that pops up over the top of a website. Often used to capture subscribe information.
 *
 *
 * Some relevant CSS variables to use for styling:
 * - `--popup-callout-background-color-override` to override the screen background color when the popup is open
 * - `--popup-callout-backdrop-filter-override` to override the screen backdrop-filter, like blur, when the popup is open
 *
 *
 * - `--popup-callout-inner-height-open-override` to override the popup window's height.
 * - `--popup-callout-inner-max-width-override` to override the popup window's max-width.
 * - `--popup-callout-inner-margin-override` to override the popup window's margin.
 * - `--popup-callout-inner-padding-override` to override the popup window's padding.
 * - `--popup-callout-inner-border-override` to override the popup window's border.
 * - `--popup-callout-inner-border-radius-override` to override the popup window's border-radius.
 * - `--popup-callout-inner-top-override` to override the popup window's top.
 * - `--popup-callout-inner-left-override` to override the popup window's left.
 * - `--popup-callout-inner-box-shadow-override` to override the popup window's box-shadow.
 * - `--popup-callout-inner-background-color-override` to override the popup window's background color.
 */
const PopupCallout = ({ cookieProps = {
    name: 'special-alert',
    value: 'true',
    path: '/',
    'max-age': 60 * 60 * 24 * 30, // 30 days
}, title, description, image, buttonVariant = 'primary', buttonSize = 'medium', buttonText = 'Subscribe', buttonLink, onSubmit, formFields, closeIcon = {
    def: faXmark,
    iconSize: 'lg',
}, showOnExit, delayTime = 15000, scrollThreshold = 300, forcePopupToShow = false, className = '', ref, ...otherProps }) => {
    const { getCookie, setCookie } = useCookies();
    const hasSeenPopupCallout = getCookie(cookieProps.name);
    const pointer = useRef({ x: 0, y: 0 });
    const finalDelayTime = process.env.NODE_ENV !== 'production' &&
        forcePopupToShow === true
        ? 0
        : delayTime;
    const [forcePopup, setForcePopup] = useState(false);
    const [isOpen, setIsOpen] = useState(forcePopup);
    const [isShortViewport, setIsShortViewport] = useState(false);
    const [isMouseMovingToClose, setIsMouseMovingToClose] = useState(false);
    const dialogRef = useRef(null);
    const instanceRef = (ref ||
        dialogRef);
    const ID = useId();
    const closeAndDismissCallout = useCallback(() => {
        setCookie({
            name: cookieProps.name,
            value: cookieProps.value,
            path: cookieProps.path,
            'max-age': cookieProps['max-age'],
        });
        if (forcePopup !== true) {
            setIsOpen(false);
        }
    }, [cookieProps, forcePopup, setCookie]);
    useEffect(() => {
        if (process.env.NODE_ENV !== 'production' &&
            forcePopupToShow === true) {
            setForcePopup(true);
        }
        else {
            setForcePopup(false);
        }
    }, [forcePopupToShow]);
    useEffect(() => {
        const handleScroll = () => {
            if (!hasSeenPopupCallout &&
                window.scrollY >= scrollThreshold) {
                setIsOpen(true);
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, [hasSeenPopupCallout, scrollThreshold]);
    useEffect(() => {
        const handleMouseLeave = (e) => {
            if (e.clientY <= 0) {
                setIsMouseMovingToClose(true);
            }
        };
        if (!hasSeenPopupCallout) {
            document.addEventListener('mouseleave', handleMouseLeave);
        }
        return () => {
            document.removeEventListener('mouseleave', handleMouseLeave);
        };
    }, [hasSeenPopupCallout]);
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (isOpen && e.key === 'Escape') {
                e.preventDefault();
                closeAndDismissCallout();
            }
        };
        if (!hasSeenPopupCallout && isOpen) {
            document.addEventListener('keydown', handleKeyDown);
        }
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [hasSeenPopupCallout, isOpen, closeAndDismissCallout]);
    useEffect(() => {
        if (showOnExit === true && isMouseMovingToClose === true) {
            setIsOpen(true);
            return () => { };
        }
        const timer = setTimeout(() => {
            setIsOpen(true);
        }, finalDelayTime);
        return () => clearTimeout(timer);
    }, [showOnExit, isMouseMovingToClose, finalDelayTime]);
    useEffect(() => {
        const checkViewportHeight = () => {
            setIsShortViewport(window.innerHeight < 400);
        };
        checkViewportHeight();
        window.addEventListener('resize', checkViewportHeight);
        return () => window.removeEventListener('resize', checkViewportHeight);
    }, []);
    // if the popuot callout has been seen, no need to load anything else.
    if (hasSeenPopupCallout && forcePopup !== true) {
        return React.createElement("div", null);
    }
    const classes = getClasses({
        classes: [
            'popup-callout',
            isOpen || forcePopup ? 'open' : '',
            formFields ? 'form' : '',
            isShortViewport ? 'short' : '',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    const handleFormSubmit = (e) => {
        e.preventDefault();
        onSubmit === null || onSubmit === void 0 ? void 0 : onSubmit(e);
        closeAndDismissCallout();
    };
    return (React.createElement(ErrorBoundary, { name: 'Popup Callout' }, (isOpen || forcePopup) && (React.createElement("dialog", { ref: instanceRef, className: classes, role: 'presentation', "aria-labelledby": `${ID}-title`, "aria-describedby": `${ID}-description`, ...otherProps, onMouseDown: (e) => {
            pointer.current = {
                x: e.clientX,
                y: e.clientY,
            };
        }, onMouseUp: (e) => {
            const { x, y } = pointer.current;
            if (Math.abs(e.clientX - x) < 10 &&
                Math.abs(e.clientY - y) < 10 &&
                e.target === (e === null || e === void 0 ? void 0 : e.currentTarget)) {
                closeAndDismissCallout();
            }
        } },
        React.createElement("div", { className: styles.inner },
            React.createElement("form", { method: 'dialog' },
                React.createElement("button", { className: styles['popup-callout-exit-button'], "aria-label": 'Close popup', onClick: closeAndDismissCallout, "aria-hidden": !isOpen, disabled: !isOpen },
                    React.createElement(Icon, { ...closeIcon }))),
            React.createElement("div", { className: styles.content },
                React.createElement("div", { className: styles.header },
                    image && React.createElement(Image, { ...image }),
                    React.createElement("h3", { className: styles.title, id: `${ID}-title` }, title)),
                React.createElement("div", { className: styles['inner-content'] },
                    description && (React.createElement("div", { className: styles.description },
                        React.createElement(Text, { className: styles.description, id: `${ID}-description`, variant: 'bodySm', weight: 'regular' }, description))),
                    formFields && (React.createElement("div", { className: styles.form },
                        React.createElement("div", { className: styles['newsletter-signup'] },
                            React.createElement("form", { onSubmit: (e) => handleFormSubmit(e) },
                                React.createElement("div", { className: styles['form-group'] },
                                    formFields.map((field) => (React.createElement(TextInput, { key: field.name, ...field }))),
                                    React.createElement(Button, { className: styles['popup-callout-submit-button'], type: 'submit', "aria-label": buttonText ||
                                            'Subscribe', variant: buttonVariant, size: buttonSize }, buttonText ||
                                        'Subscribe'))))))),
                !formFields && buttonLink && (React.createElement(Link, { onClick: closeAndDismissCallout, to: buttonLink, className: styles['popup-callout-link'] },
                    React.createElement(Button, { className: styles['popup-callout-link-button'], "aria-label": buttonText || 'Subscribe', variant: buttonVariant, size: buttonSize }, buttonText || 'Subscribe')))))))));
};
export default PopupCallout;

import React, { useRef, useState, useEffect } from 'react';
import { faXmark } from '@fortawesome/pro-solid-svg-icons';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import Link from '../Link';
import Button from '../Button';
import Icon from '../Icon';
import { Text } from '../Text';
import { useCookies, useIsClient } from '../../hooks';
import styles from './CookieBanner.module.css';
/**
 * A Banner displaying specific info regarding cookies and accepting their use.
 *
 * The following classes and CSS variables can be utilized for conditional rendering / to override default styles:
 * - `--cookie-banner-width-override`: Overrides the width of the banner.
 * - `--cookie-banner-max-width-override`: Overrides the max-width of the banner.
 * - `--cookie-banner-margin-override`: Overrides the margin of the banner.
 * - `--cookie-banner-bottom-override`: Overrides the fixed bottom position of the banner.
 * - `--cookie-banner-left-override`: Overrides the fixed left position of the banner.
 * - `--cookie-banner-box-shadow-override`: Adjusts box-shadow of the banner.
 * - `--cookie-banner-border-override`: Adjusts the border of the banner.
 * - `--cookie-banner-border-radius-override`: Adjusts the border radius of the banner.
 * - `--cookie-banner-padding-override`: Adjusts the padding of the banner.
 * - `--cookie-banner-inner-flex-direction-override`: Adjusts flex-direction of the banner content.
 * - `--cookie-banner-inner-gap-override`: Adjusts gap of the banner content.
 * - `--cookie-banner-link-display-override`: Adjusts the position of the link in the banner content.
 */
const CookieBanner = ({ description, link, linkText, buttonText = 'Accept', closeIcon = {
    iconSize: 'lg',
    def: faXmark,
}, children, className = '', ref, ...otherProps }) => {
    const { getCookie, setCookie } = useCookies();
    const isClient = useIsClient();
    const cookieName = 'cookie-banner-seen';
    const dialogRef = useRef(null);
    const instanceRef = (ref ||
        dialogRef);
    const [isOpen, setIsOpen] = useState(false);
    const [hasCheckedCookie, setHasCheckedCookie] = useState(false);
    // Check for cookie only after client-side hydration
    useEffect(() => {
        if (isClient) {
            const hasSeenCookieBanner = getCookie(cookieName);
            setIsOpen(!hasSeenCookieBanner);
            setHasCheckedCookie(true);
        }
    }, [isClient, getCookie]);
    // During SSR and before cookie check, render hidden placeholder
    if (!hasCheckedCookie) {
        return (React.createElement(ErrorBoundary, { name: 'Cookie Banner' },
            React.createElement("dialog", { ref: instanceRef, style: { display: 'none' }, "aria-hidden": 'true' })));
    }
    // if the banner is seen, no need to load anything else.
    if (!isOpen) {
        return null;
    }
    const classes = getClasses({
        classes: [
            'cookie-banner',
            isOpen ? 'open' : '',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    let child = children;
    if (children && typeof children === 'string') {
        child = (React.createElement("span", { className: styles['child-content'], "data-inner-html": true, 
            // eslint-disable-next-line react/no-danger
            dangerouslySetInnerHTML: {
                __html: children,
            } }));
    }
    const closeAndAcceptCookieBanner = () => {
        setCookie({
            name: cookieName,
            value: 'true',
            path: '/',
            'max-age': 1438560 * 60, // 999 days
        });
        setIsOpen(false);
    };
    return (React.createElement(ErrorBoundary, { name: 'Cookie Banner' }, isOpen && (React.createElement("dialog", { ref: instanceRef, className: classes, ...otherProps },
        React.createElement("div", { className: styles.inner },
            React.createElement("form", { method: 'dialog' },
                React.createElement("button", { className: styles['cookie-banner-exit-button'], "aria-label": 'Accept cookies use', onClick: closeAndAcceptCookieBanner, "aria-hidden": !isOpen, disabled: !isOpen },
                    React.createElement(Icon, { ...closeIcon }))),
            React.createElement("div", { className: styles['inner-content'] },
                child || (React.createElement("div", { className: styles.content },
                    React.createElement(Text, { className: styles.description, variant: 'bodySm', weight: 'regular' },
                        description,
                        " ",
                        link && ' ',
                        link && (React.createElement(Link, { className: styles.link, to: link }, linkText || link.url))))),
                React.createElement(Button, { className: styles['cookie-banner-accept-button'], "aria-label": 'Accept cookies use', variant: 'secondaryGray', onClick: closeAndAcceptCookieBanner }, buttonText || 'Accept')))))));
};
export default CookieBanner;

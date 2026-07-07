import React, { useState, useRef, useLayoutEffect, createRef, useCallback, } from 'react';
import { faClose } from '@fortawesome/pro-regular-svg-icons';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import Button from '../Button';
import { usePopover, useBoundingClientRect } from '../../hooks';
import { WrapLink } from '../Link';
import Icon from '../Icon';
import styles from './OverflowNavbar.module.css';
/**
 * Non-primary navigation that will show links and a popup with any overflow links.
 */
const OverflowNavbar = ({ navLinks = [], popoverPositionArgs, triggerButtonProps = {
    size: 'large',
    variant: 'primary',
    'aria-label': 'All Categories',
}, closeButtonProps, triggerButtonText = 'All Categories', triggerButtonTextMobile, triggerButtonMobileProps, linkIcon, navLinkGap = 20, navLinkDescriptorText, maxVisible, className = '', ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['overflow-navbar', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    let maxVisibleCount = maxVisible;
    if (maxVisible !== undefined &&
        (typeof maxVisible !== 'number' || Number.isNaN(maxVisible))) {
        if (process.env.NODE_ENV !== 'production') {
            // eslint-disable-next-line no-console
            console.warn(`maxVisible must be a number. It's value will be cleared.`);
        }
        maxVisibleCount = undefined;
    }
    else if (maxVisible !== undefined && maxVisible < 1) {
        if (process.env.NODE_ENV !== 'production') {
            // eslint-disable-next-line no-console
            console.warn(`maxVisible must be a positive number. It will be updated to 1.`);
        }
        maxVisibleCount = 1;
    }
    const mobileButtonText = triggerButtonTextMobile !== null && triggerButtonTextMobile !== void 0 ? triggerButtonTextMobile : triggerButtonText;
    const mobileButtonTrigger = triggerButtonMobileProps !== null && triggerButtonMobileProps !== void 0 ? triggerButtonMobileProps : triggerButtonProps;
    const [visibleLinks, setVisibleLinks] = useState(navLinks === null || navLinks === void 0 ? void 0 : navLinks.slice(0, maxVisibleCount));
    const [overflowLinks, setOverflowLinks] = useState(navLinks);
    const [initialized, setInitialized] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const clientRef = useRef(null);
    const instanceRef = (ref ||
        clientRef);
    const listRef = useRef(null);
    const navLinkDescriptorTextRef = useRef(null);
    const liRefs = useRef(navLinks === null || navLinks === void 0 ? void 0 : navLinks.map(() => createRef()));
    const clientBounds = useBoundingClientRect(instanceRef);
    const NAV_GAP = navLinkGap || 20;
    const closeButtonArgs = closeButtonProps || {
        size: 'medium',
        variant: 'secondaryGray',
        'aria-label': 'Close ',
        endIcon: {
            def: faClose,
            iconSize: 'md',
            widthType: 'fixed',
        },
    };
    const updateLinks = useCallback(() => {
        const visible = [];
        const overflow = [];
        let descriptorText = 0;
        if (navLinkDescriptorTextRef.current) {
            descriptorText =
                navLinkDescriptorTextRef.current.offsetWidth;
        }
        else {
            descriptorText = 0;
        }
        if (listRef.current &&
            clientBounds &&
            (clientBounds === null || clientBounds === void 0 ? void 0 : clientBounds.width) > 600) {
            const containerWidth = listRef.current.offsetWidth - NAV_GAP - descriptorText;
            let totalWidth = 0;
            navLinks.forEach((_, index) => {
                const linkEl = liRefs.current[index]
                    .current;
                if (linkEl) {
                    const linkWidth = (linkEl === null || linkEl === void 0 ? void 0 : linkEl.offsetWidth) || 0;
                    if (totalWidth + linkWidth > containerWidth ||
                        (maxVisibleCount && index >= maxVisibleCount)) {
                        overflow.push(navLinks[index]);
                    }
                    else {
                        visible.push(navLinks[index]);
                        totalWidth += linkWidth;
                    }
                }
            });
            setVisibleLinks(visible);
            setOverflowLinks(overflow);
        }
        else {
            setVisibleLinks([]);
            setOverflowLinks(navLinks);
        }
        if (clientBounds && (clientBounds === null || clientBounds === void 0 ? void 0 : clientBounds.width) > 600) {
            setIsMobile(false);
        }
        else {
            setIsMobile(true);
        }
    }, [navLinks, clientBounds, NAV_GAP, listRef, maxVisibleCount]);
    useLayoutEffect(() => {
        updateLinks();
        const resizeHandler = () => {
            updateLinks();
        };
        if (initialized === false) {
            setInitialized(true);
        }
        window.addEventListener('resize', resizeHandler);
        return () => window.removeEventListener('resize', resizeHandler);
    }, [updateLinks, initialized]);
    const [popover, trigger, PopoverStyles, id] = usePopover(popoverPositionArgs !== undefined
        ? { ...popoverPositionArgs }
        : {
            placement: [
                {
                    anchor: 'viewport',
                    block: 'start',
                    inline: 'center',
                    gap: 32,
                },
                {
                    anchor: 'relative',
                    position: 'bottom',
                    alignment: 'end',
                    gap: 17,
                    breakpoint: 37.5,
                },
            ],
        });
    if (!navLinks || navLinks.length === 0) {
        if (process.env.NODE_ENV !== 'production') {
            // eslint-disable-next-line no-console
            console.warn(`navLinks must be provided as an array and must not be empty.`);
        }
        return React.createElement("div", null);
    }
    return (React.createElement(ErrorBoundary, { name: 'Overflow Navbar' },
        React.createElement("div", { ref: instanceRef, className: classes, ...otherProps },
            overflowLinks && (React.createElement(Button, { className: `${styles['trigger-button-none-visible']} ${visibleLinks.length === 0 && !isMobile
                    ? styles.show
                    : styles.hide} ${initialized ? 'init' : ''}`, ...(visibleLinks.length === 0 &&
                    !isMobile && {
                    ...trigger,
                }), tabIndex: visibleLinks.length === 0 && !isMobile
                    ? 0
                    : -1, "aria-hidden": !(visibleLinks.length === 0 && !isMobile), ...(isMobile
                    ? mobileButtonTrigger
                    : triggerButtonProps) }, isMobile
                ? mobileButtonText
                : triggerButtonText)),
            React.createElement("div", { className: `${styles['visible-wrapper']} ${!visibleLinks.length ? styles['no-links'] : ''}` },
                React.createElement("div", { ref: listRef, className: styles['visible-list'] },
                    navLinkDescriptorText && (React.createElement("span", { ref: navLinkDescriptorTextRef, className: styles.descriptor }, navLinkDescriptorText)),
                    navLinks && (React.createElement("ul", { className: styles.visible }, navLinks.map((navLink, index) => (React.createElement("li", { key: navLink.title, className: index >= visibleLinks.length
                            ? styles.hidden
                            : styles.visible, "aria-hidden": index >= visibleLinks.length, ref: liRefs.current[index] },
                        React.createElement(WrapLink, { tabIndex: index >=
                                visibleLinks.length
                                ? -1
                                : 0, link: navLink.link }, navLink.title))))))),
                overflowLinks && (React.createElement("div", { className: styles['overflow-wrapper'] },
                    React.createElement(Button, { className: `${styles['trigger-button']} ${overflowLinks.length > 0
                            ? styles.visible
                            : styles.hidden}`, ...((visibleLinks.length > 0 ||
                            isMobile) && {
                            ...trigger,
                        }), ...(isMobile
                            ? mobileButtonTrigger
                            : triggerButtonProps), tabIndex: visibleLinks.length > 0 || isMobile
                            ? 0
                            : -1, "aria-hidden": !(visibleLinks.length > 0 ||
                            isMobile) }, isMobile
                        ? mobileButtonText
                        : triggerButtonText),
                    React.createElement("div", { className: styles['overflow-content'], "aria-label": `${isMobile
                            ? mobileButtonText
                            : triggerButtonText}` || 'View All', ...popover },
                        React.createElement(PopoverStyles, null),
                        React.createElement(Button, { className: styles['close-button'], ...closeButtonArgs, popoverTarget: id }),
                        React.createElement("div", { className: styles['overflow-list'] },
                            React.createElement("ul", { className: styles.overflow }, overflowLinks.map((navLink) => (React.createElement("li", { key: navLink.title },
                                React.createElement(WrapLink, { link: navLink.link },
                                    navLink.title,
                                    linkIcon && (React.createElement(Icon, { ...linkIcon })))))))))))))));
};
export default OverflowNavbar;

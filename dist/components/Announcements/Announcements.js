import React, { useState, useEffect } from 'react';
import { faXmark } from '@fortawesome/pro-solid-svg-icons';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import Link from '../Link';
import Icon from '../Icon';
import { Text } from '../Text';
import SlideMedia from '../SlideMedia';
import { useCookies } from '../../hooks';
import styles from './Announcements.module.css';
/**
 * An announcement banner at the top of a page.
 *
 * The following CSS variables can be utilized to override default styles:
 * - `--announcements-bg-color-override`: An override for the background color that can be set at slide level.
 * - `--announcements-close-transition-override`: Overrides the transitions when Announcements closes.
 * - `--announcements-padding-override`: Overrides the padding of the Announcements.
 * - `--announcements-body-content-max-width-override`: Overrides the max-width of the Announcements content.
 * - `--announcements-color-override`: Overrides the text color for the Announcements component.
 * - `--announcements-title-font-size-override`, `--announcements-title-line-height-override`, `--announcements-title-letter-spacing-override`, `--announcements-title-font-weight-override`: Overrides for the Announcements title text.
 * - `--announcements-description-font-size-override`, `--announcements-description-line-height-override`, `--announcements-description-letter-spacing-override`, `--announcements-description-font-weight-override`: Overrides for the Announcements description text.
 * - `--announcements-image-max-width-override`, `--announcements-image-max-height-override`: Overrides for the Announcements image size.
 * - `--announcements-image-border-radius-override`: Overrides for the Announcements image border radius.
 */
const Announcements = ({ id, title, description, link, asset, ctaLabel, slideColor, heading = 3, ctaButtonProps, hideImage = false, hideLink = false, closeButtonContent, className = '', ref, style, ...otherProps }) => {
    var _a;
    const { getCookie, setCookie } = useCookies();
    const cookieName = `announcements_${id}`;
    const hasSeenAnnouncement = getCookie(cookieName);
    const [isOpen, setIsOpen] = useState(true);
    const [useTransition, setUseTransition] = useState();
    const classes = getClasses({
        classes: [
            'announcements',
            isOpen ? 'visible' : 'hidden',
            useTransition ? 'transition' : '',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    const handleCloseAnnouncement = () => {
        setCookie({
            name: cookieName,
            value: 'true',
            path: '/',
            'max-age': 1438560 * 60, // 999 days
        });
        setUseTransition(true);
    };
    useEffect(() => {
        if (!useTransition)
            return undefined;
        const timeout = setTimeout(() => {
            setIsOpen(false);
        }, 500);
        return () => clearTimeout(timeout);
    }, [useTransition]);
    if (!id || !title) {
        if (typeof process !== 'undefined' &&
            ((_a = process.env) === null || _a === void 0 ? void 0 : _a.NODE_ENV) !== 'production') {
            // eslint-disable-next-line no-console
            console.error('A slide must be provided to render the announcement.');
        }
        return React.createElement("div", null);
    }
    if (hasSeenAnnouncement) {
        return React.createElement("div", null);
    }
    return (React.createElement(ErrorBoundary, { name: 'Announcements' },
        React.createElement("div", { ref: ref, className: classes, style: {
                ...(slideColor
                    ? {
                        '--announcements-bg-color': slideColor,
                    }
                    : {}),
                ...style,
            }, ...otherProps },
            React.createElement("div", { className: styles.body },
                !hideImage && (asset === null || asset === void 0 ? void 0 : asset.type) === 'image' && (React.createElement(SlideMedia, { className: styles['announcement-img-cont'], asset: {
                        ...asset,
                        loading: 'eager',
                    }, "aria-label": title })),
                React.createElement(Text, { className: styles.title, as: `h${heading}` }, title),
                React.createElement("div", { className: styles.content },
                    React.createElement(Text, { className: styles.description }, description),
                    !hideLink && link && (React.createElement(Link, { ...ctaButtonProps, className: styles['read-more'], to: link, variant: (ctaButtonProps === null || ctaButtonProps === void 0 ? void 0 : ctaButtonProps.variant) ||
                            'secondaryGray', size: (ctaButtonProps === null || ctaButtonProps === void 0 ? void 0 : ctaButtonProps.size) || 'small' }, (ctaButtonProps === null || ctaButtonProps === void 0 ? void 0 : ctaButtonProps.label) ||
                        ctaLabel ||
                        'Read More')))),
            React.createElement("button", { className: styles['close-button'], "aria-label": 'Close announcement', onKeyDown: (e) => {
                    if (e.key === 'Enter' ||
                        e.key === 'Space' ||
                        e.code === 'Enter' ||
                        e.code === 'Space') {
                        handleCloseAnnouncement();
                    }
                }, onClick: handleCloseAnnouncement }, closeButtonContent !== null && closeButtonContent !== void 0 ? closeButtonContent : (React.createElement(Icon, { def: faXmark, iconSize: 'lg' }))))));
};
export default Announcements;

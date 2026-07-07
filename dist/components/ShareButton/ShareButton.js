import React from 'react';
import { faArrowUpFromBracket } from '@fortawesome/pro-solid-svg-icons';
import { faEnvelope } from '@fortawesome/pro-regular-svg-icons';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import usePopover from '../../hooks/usePopover/usePopover';
import Button from '../Button';
import SocialIcon from '../SocialIcon/SocialIcon';
import styles from './ShareButton.module.css';
const shareMenuItems = [
    {
        id: 'email',
        label: 'Share by Email',
        iconColor: 'var(--gray-600)',
        icon: 'custom',
        customIcon: {
            def: faEnvelope,
        },
        getUrl: ({ pageUrl, pageTitle }) => `mailto:?subject=${pageTitle}&body=${pageUrl}`,
    },
    {
        id: 'twitter',
        label: 'Share on Twitter',
        iconColor: 'var(--base-black)',
        icon: 'twitter-x',
        getUrl: ({ pageUrl, pageTitle }) => `https://twitter.com/share?url=${pageUrl}&text=${pageTitle}`,
    },
    {
        id: 'facebook',
        label: 'Share on Facebook',
        iconColor: '#0865FE',
        icon: 'facebook',
        getUrl: ({ pageUrl }) => `https://www.facebook.com/sharer/sharer.php?u=${pageUrl}`,
    },
    {
        id: 'linkedin',
        label: 'Share on LinkedIn',
        iconColor: '#006EAB',
        icon: 'linkedin',
        getUrl: ({ pageUrl, pageTitle }) => `https://www.linkedin.com/shareArticle?url=${pageUrl}&title=${pageTitle}`,
    },
    {
        id: 'reddit',
        label: 'Share on Reddit',
        iconColor: '#F54300',
        icon: 'reddit',
        getUrl: ({ pageUrl, pageTitle }) => `https://reddit.com/submit?url=${pageUrl}&title=${pageTitle}`,
    },
];
/**
 * A button that opens a popover with share options
 *
 * CSS Custom Properties:
 * - `--share-button-backdrop-filter-override`: The backdrop filter to apply to the share button
 * - `--share-button-background-color-override`: The background color to apply to the share button
 * - `--share-button-background-color-hover-override`: The background color to apply to the share button on hover
 * - `--share-button-background-color-disabled-override`: The background color to apply to the share button when disabled
 * - `--share-button-disabled-text-opacity-override`: The opacity to apply to the text of the share button when disabled
 * - `--share-button-menu-background-override`: The background color to apply to the share button menu
 */
const ShareButton = ({ className = '', popoverArgs, buttonIcon = {
    def: faArrowUpFromBracket,
}, buttonText, colorVariant = 'light', pageUrl, pageTitle, ref, ...otherProps }) => {
    const classes = getClasses({
        classes: [
            'share-button',
            colorVariant,
            buttonText ? 'with-text' : 'icon-only',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    const ariaLabel = (otherProps === null || otherProps === void 0 ? void 0 : otherProps['aria-label']) || 'Share';
    const sanitizedArgs = { ...otherProps };
    delete sanitizedArgs['aria-label'];
    const popoverArgsActual = { ...popoverArgs };
    if (!popoverArgsActual.placement) {
        popoverArgsActual.placement = {
            anchor: 'relative',
            position: 'bottom',
            alignment: 'center',
        };
    }
    const [popover, trigger, PopoverStyles] = usePopover(popoverArgsActual);
    const buttonProps = {
        ...trigger,
        label: ariaLabel,
        variant: 'custom',
        size: 'small',
        startIcon: buttonIcon,
        className: styles['share-button-trigger'],
        ...sanitizedArgs,
    };
    return (React.createElement(ErrorBoundary, { name: 'ShareButton' },
        React.createElement("div", { className: classes },
            (buttonText === null || buttonText === void 0 ? void 0 : buttonText.length) ? (React.createElement(Button, { ref: ref, ...buttonProps }, buttonText)) : (React.createElement(Button, { ref: ref, ...buttonProps })),
            React.createElement(PopoverStyles, null),
            React.createElement("div", { ...popover, "aria-label": 'Share Menu' },
                React.createElement("div", { className: styles['share-menu'] }, shareMenuItems.map((item) => (React.createElement(SocialIcon, { className: styles['share-menu-item'], style: {
                        '--icon-color': item.iconColor ||
                            'var(--gray-600)',
                    }, key: item.id, socialName: item.icon, customIcon: item.customIcon, "aria-label": item.label, sizeVariant: 'md', link: {
                        url: item.getUrl({
                            pageUrl: encodeURIComponent(pageUrl ||
                                typeof window !==
                                    'undefined'
                                ? window.location.href
                                : ''),
                            pageTitle: encodeURIComponent(pageTitle ||
                                typeof document !==
                                    'undefined'
                                ? document.title
                                : ''),
                        }),
                        target: '_blank',
                    } }))))))));
};
export default ShareButton;

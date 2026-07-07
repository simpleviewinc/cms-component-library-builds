import React from 'react';
import { faCamera } from '@fortawesome/pro-regular-svg-icons';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import Sticker from '../Sticker';
import styles from './PhotoCredit.module.css';
/**
 * The photo credit component displays the text of the photo credit.
 */
const PhotoCredit = ({ title, variant = 'contained', icon = faCamera, hideIcon = false, className = '', ref, ...args }) => {
    const classes = getClasses({
        classes: [
            'photo-credit',
            variant,
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    return (React.createElement(ErrorBoundary, { name: 'PhotoCredit' },
        React.createElement("p", { className: 'sr-only' },
            "Photo Credit: ",
            title),
        React.createElement("div", { ref: ref, className: classes, "aria-hidden": 'true', ...args },
            React.createElement(Sticker, { className: styles['photo-credit-sticker'], title: title, size: 'small', colorVariant: 'gray', startIcon: hideIcon
                    ? undefined
                    : {
                        def: icon,
                        iconSize: 'xs',
                    } }))));
};
export default PhotoCredit;

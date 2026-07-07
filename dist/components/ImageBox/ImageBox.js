import React from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import Image from '../Image/Image';
import PhotoCredit from '../PhotoCredit';
import { Text } from '../Text';
import styles from './ImageBox.module.css';
/**
 * The Image Box component renders an image with an optional photo credit and caption.
 * Accepts MediaType format with generated sources for responsive image handling.
 */
const ImageBox = ({ image: { sources, defaultSource, altText, id, credit }, caption = undefined, hidePhotoCredit = false, hidePhotoCreditIcon = false, fullwidth, className = '', ref, ...otherProps }) => {
    const classes = getClasses({
        classes: [
            'image-box',
            fullwidth ? 'full-width' : 'contained-width',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    return (React.createElement(ErrorBoundary, { name: 'ImageBox' },
        React.createElement("figure", { ref: ref, className: classes, ...otherProps },
            React.createElement("div", { className: styles['image-box-inner'] },
                React.createElement("div", { className: styles['image-container'] },
                    React.createElement(Image, { sources: sources, defaultSource: defaultSource, altText: altText, id: id }),
                    !!credit && !hidePhotoCredit && (React.createElement(PhotoCredit, { title: credit, hideIcon: hidePhotoCreditIcon }))),
                !!(caption === null || caption === void 0 ? void 0 : caption.trim().length) && (React.createElement("figcaption", { className: styles.caption },
                    React.createElement(Text, { variant: 'textTiny' }, caption.trim())))))));
};
export default ImageBox;

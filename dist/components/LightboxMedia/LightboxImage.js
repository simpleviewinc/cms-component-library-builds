import React from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import Image from '../Image';
import PhotoCredit from '../PhotoCredit';
import { Text } from '../Text';
import styles from './LightboxImage.module.css';
/**
 * The image component used in the lightbox suite and is used in the Lightbox Media component.
 */
const LightboxImage = ({ credit, caption, className = '', ref, ...args }) => {
    const classes = getClasses({
        classes: ['lightbox-image', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(ErrorBoundary, { name: 'LightboxImage' },
        React.createElement("div", { ref: ref, className: classes },
            React.createElement("div", { className: styles['lightbox-img-cont'] },
                React.createElement("div", { className: styles['lightbox-image'] },
                    React.createElement(Image, { ...args })),
                credit && (React.createElement("div", { className: styles['lightbox-photo-credit'] },
                    React.createElement(PhotoCredit, { title: credit })))),
            caption && (React.createElement(Text, { className: styles.caption, variant: 'textXs', weight: 'regular' }, caption)))));
};
export default LightboxImage;

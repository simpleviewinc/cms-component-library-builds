import React from 'react';
import { faAngleRight } from '@fortawesome/pro-solid-svg-icons';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import Image from '../Image';
import { Text } from '../Text';
import Link from '../Link';
import Icon from '../Icon';
import styles from './NavigationCallout.module.css';
/**
 * This component is used to display a callout with an image and text. It is intended for use with the `Navigation` component.
 */
const NavigationCallout = ({ className = '', heading = 3, title, image, buttonLabel, buttonUrl, icon, ref, ...args }) => {
    const classes = getClasses({
        classes: ['navigation-callout', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    const shouldRenderButton = !!buttonUrl && !!buttonLabel;
    return (React.createElement(ErrorBoundary, { name: 'NavigationCallout' },
        React.createElement("article", { ref: ref, className: classes, ...args },
            !!(image === null || image === void 0 ? void 0 : image.id) && (React.createElement("div", { className: styles['img-cont'] },
                React.createElement(Image, { id: image.id, className: styles['image-slide'], sources: image.sources, defaultSource: image.defaultSource, altText: image === null || image === void 0 ? void 0 : image.altText, loading: image.loading }))),
            React.createElement("div", { className: styles.content },
                !!icon && (React.createElement("div", { className: styles['icon-container'] }, icon)),
                !!title && (React.createElement(Text, { as: `h${heading}`, variant: 'textLg', weight: 'bold', className: styles.title }, title)),
                shouldRenderButton && (React.createElement(Link, { className: styles['read-more'], to: { url: buttonUrl }, size: 'xxlarge', variant: 'linkWhite' },
                    buttonLabel,
                    React.createElement(Icon, { className: styles['arrow-icon'], def: faAngleRight, widthType: 'fixed', iconSize: 'md' })))))));
};
export default NavigationCallout;

import React from 'react';
import { faChevronRight } from '@fortawesome/pro-solid-svg-icons';
import { getClasses } from '../../lib/componentLib';
import Cover from '../Cover';
import CollectionHeader from '../CollectionHeader/CollectionHeader';
import Marquee from '../Marquee';
import ErrorBoundary from '../ErrorBoundary';
import styles from './DynamicMosaic.module.css';
/**
 * Dynamic Mosaic displays data as a covers in set layouts of 3 or 4 slides.
 */
const DynamicMosaic = ({ slides, slideHeading = 3, heading = 2, headingTitle, headingLink, headingLinkEndIcon = {
    def: faChevronRight,
    iconSize: 'sm',
}, headingButtonText = 'View All', hideDescription, fullwidth, className = '', ref, ...otherProps }) => {
    var _a, _b;
    const sanitizedArr = slides.slice(0, 4);
    const classes = getClasses({
        classes: [
            'dynamic-mosaic',
            sanitizedArr.length === 3 ? 'three-slides' : 'four-slides',
            fullwidth ? 'full-width' : 'contained-width',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    if (slides.length > 4) {
        if (typeof process !== 'undefined' &&
            ((_a = process.env) === null || _a === void 0 ? void 0 : _a.NODE_ENV) !== 'production') {
            // eslint-disable-next-line no-console
            console.warn(`Dynamic Mosaic: Received too many slides in data. Only the first four will render.`);
        }
    }
    if (slides.length < 3) {
        if (typeof process !== 'undefined' &&
            ((_b = process.env) === null || _b === void 0 ? void 0 : _b.NODE_ENV) !== 'production') {
            // eslint-disable-next-line no-console
            console.warn(`Dynamic Mosaic: Requires three slides to render but ${slides.length} provided. Component will not render.`);
        }
        return React.createElement("div", null);
    }
    return (React.createElement(ErrorBoundary, { name: 'Dynamic Mosaic' },
        React.createElement("div", { ref: ref, className: classes, ...otherProps },
            React.createElement(CollectionHeader, { className: styles.header, title: headingTitle, heading: heading, link: headingLink, linkEndIcon: headingLinkEndIcon, buttonName: headingButtonText }),
            React.createElement(Marquee, { variant: sanitizedArr.length === 3
                    ? 'mosaic1'
                    : 'mosaic2' }, sanitizedArr.map((slide) => {
                const { description, ...slideProps } = slide;
                return (React.createElement("div", { key: slide.id, className: styles['cover-container'] },
                    React.createElement(Cover, { className: styles['slide-primary'], heading: slideHeading, ...slideProps, ...(!hideDescription &&
                            description && {
                            description,
                        }) })));
            })))));
};
export default DynamicMosaic;

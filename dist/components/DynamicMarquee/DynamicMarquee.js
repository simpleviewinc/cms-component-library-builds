import React from 'react';
import { faChevronRight } from '@fortawesome/pro-solid-svg-icons';
import { getClasses } from '../../lib/componentLib';
import Cover from '../Cover';
import CollectionHeader from '../CollectionHeader/CollectionHeader';
import Postcard from '../Postcard';
import ErrorBoundary from '../ErrorBoundary';
import styles from './DynamicMarquee.module.css';
/**
 * Dynamic Marquee displays data as a cover and three postcards.
 */
const DynamicMarquee = ({ featureSlide, slides, slideHeading = 3, heading = 2, headingTitle, headingLink, headingLinkEndIcon = {
    def: faChevronRight,
    iconSize: 'sm',
}, headingButtonText = 'View All', fullwidth, className = '', ref, ...otherProps }) => {
    var _a, _b, _c;
    const classes = getClasses({
        classes: [
            'dynamic-marquee',
            fullwidth ? 'full-width' : 'contained-width',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    const sanitizedArr = slides.slice(0, 3);
    if (!featureSlide) {
        if (typeof process !== 'undefined' &&
            ((_a = process.env) === null || _a === void 0 ? void 0 : _a.NODE_ENV) !== 'production') {
            // eslint-disable-next-line no-console
            console.warn(`Dynamic Marquee: A featureSlide must be provided to render.`);
        }
    }
    if (slides.length > 3) {
        if (typeof process !== 'undefined' &&
            ((_b = process.env) === null || _b === void 0 ? void 0 : _b.NODE_ENV) !== 'production') {
            // eslint-disable-next-line no-console
            console.warn(`Dynamic Marquee: Received too many slides in data. Only the first three will render.`);
        }
    }
    if (slides.length < 3) {
        if (typeof process !== 'undefined' &&
            ((_c = process.env) === null || _c === void 0 ? void 0 : _c.NODE_ENV) !== 'production') {
            // eslint-disable-next-line no-console
            console.warn(`Dynamic Marquee: Requires three slides to render but ${slides.length} provided. Component will not render.`);
        }
        return React.createElement("div", null);
    }
    return (React.createElement(ErrorBoundary, { name: 'Dynamic Marquee' },
        React.createElement("div", { ref: ref, className: classes, ...otherProps },
            React.createElement(CollectionHeader, { className: styles.header, title: headingTitle, heading: heading, link: headingLink, linkEndIcon: headingLinkEndIcon, buttonName: headingButtonText }),
            React.createElement("div", { className: styles['content-wrapper'] },
                featureSlide && (React.createElement(Cover, { className: styles['slide-primary'], key: featureSlide.id, heading: slideHeading, ...featureSlide })),
                React.createElement("div", { className: styles['slide-secondary-wrapper'] }, sanitizedArr.map((slide) => (React.createElement(Postcard, { className: styles['slide-secondary'], key: slide.id, ...slide, sponsored: false, heading: slideHeading }))))))));
};
export default DynamicMarquee;

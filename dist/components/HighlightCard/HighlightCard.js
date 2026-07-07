import React, { useId } from 'react';
import { faChevronRight } from '@fortawesome/pro-solid-svg-icons';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import HighlightCardSlide from './HighlightCardSlide/HighlightCardSlide';
import CollectionHeader from '../CollectionHeader/CollectionHeader';
import styles from './HighlightCard.module.css';
/**
 * The HighlightCard component displays between 2 and 4 highlight cards in a row.
 *
 * If the `dataArray` prop is empty or contains less than 2 slides, the component will not render anything.
 *
 * If the `dataArray` prop contains more than 4 slides, the component will only display the first 4 slides.
 */
const HighlightCard = ({ dataArray: dataArrayArg = [], headingTitle, heading = 2, slideHeading = 3, headingLink, headingLinkEndIcon = {
    def: faChevronRight,
    iconSize: 'sm',
}, headingButtonText = 'View All', className = '', fullwidth = false, defaultButtonText = 'Read More', ref, ...otherProps }) => {
    var _a, _b;
    const id = `highlight-card-${useId()}`;
    if (dataArrayArg.length < 2) {
        if (typeof process !== 'undefined' &&
            ((_a = process.env) === null || _a === void 0 ? void 0 : _a.NODE_ENV) !== 'production') {
            // eslint-disable-next-line no-console
            console.error(`HighlightCard: dataArray must contain at least 2 slides, got ${dataArrayArg.length}, component will not render.`);
        }
        return null;
    }
    if (dataArrayArg.length > 4) {
        if (typeof process !== 'undefined' &&
            ((_b = process.env) === null || _b === void 0 ? void 0 : _b.NODE_ENV) !== 'production') {
            // eslint-disable-next-line no-console
            console.warn(`HighlightCard: dataArray must contain at most 4 slides, got ${dataArrayArg.length}, component will only display the first 4 slides.`);
        }
    }
    const dataArray = dataArrayArg.slice(0, 4);
    const classes = getClasses({
        classes: [
            'highlight-card',
            `slide-count-${dataArray.length}`,
            fullwidth ? 'full-width' : 'contained-width',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    return (React.createElement(ErrorBoundary, { name: 'HighlightCard' },
        React.createElement("div", { ref: ref, className: classes, ...otherProps },
            React.createElement(CollectionHeader, { title: headingTitle, heading: heading, link: headingLink, linkEndIcon: headingLinkEndIcon, buttonName: headingButtonText }),
            React.createElement("div", { className: `container-wrapper ${styles['container-wrapper']}` }, dataArray.map(({ slideId, ...slide }) => (React.createElement("div", { key: `${id}-${slideId}`, id: `${id}-${slideId}`, className: `container-root ${styles['container-root']}` },
                React.createElement(HighlightCardSlide, { ...slide, buttonText: slide.buttonText ||
                        defaultButtonText, heading: slide.heading || slideHeading }))))))));
};
export default HighlightCard;

import React from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import TrailImage from './layout/TrailImage';
import TrailMap from './layout/TrailMap';
import TrailAccordion from './layout/TrailAccordion';
import TrailCta from './layout/TrailCta';
import TrailTextDetails from './layout/TrailTextDetails';
import styles from './TrailDetail.module.css';
/**
 * The detail layout for the Trail slides.
 */
const TrailDetail = ({ difficulty, title, category, duration, distance, ascent, startDate, endDate, address, link, latitude, longitude, asset, id, description, region, distanceMeasure = 'miles', ascentMeasure = 'ft', dateFormat, assetFormat, imageExpandButtonIcon, imageExpandButtonText, sliderMedia, hideAccordion = false, accordionTabs, defaultOpenAccordionTab = 'overview', shareButtonProps, useMapPlaceholder, hideMapExpandButton, mapPlaceholderProps, mapExpandButtonIcon, mapExpandButtonText, mapProps, detailTextOverride, className = '', ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['trail-detail', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(ErrorBoundary, { name: 'Trail Detail' },
        React.createElement("div", { ref: ref, className: classes, ...otherProps },
            React.createElement("div", { className: styles['content-wrapper'] }, detailTextOverride || (React.createElement(TrailTextDetails, { difficulty: difficulty, title: title, category: category, duration: duration, distance: distance, ascent: ascent, startDate: startDate, endDate: endDate, address: address, link: link, dateFormat: dateFormat, distanceMeasure: distanceMeasure, ascentMeasure: ascentMeasure, region: region }))),
            hideAccordion === false && (React.createElement("div", { className: styles['accordion-wrapper'] },
                React.createElement(TrailAccordion, { description: description, accordionTabs: accordionTabs, defaultOpenAccordionTab: defaultOpenAccordionTab }))),
            React.createElement("div", { className: styles['image-wrapper'] }, asset && (React.createElement(TrailImage, { asset: asset, sliderMedia: sliderMedia, assetFormat: assetFormat, imageExpandButtonIcon: imageExpandButtonIcon, imageExpandButtonText: imageExpandButtonText }))),
            React.createElement("div", { className: styles['cta-wrapper'] },
                React.createElement(TrailCta, { id: id, shareButtonProps: shareButtonProps })),
            React.createElement("div", { className: styles['map-wrapper'] },
                React.createElement(TrailMap, { latitude: latitude, longitude: longitude, useMapPlaceholder: useMapPlaceholder, hideMapExpandButton: hideMapExpandButton, mapPlaceholderProps: mapPlaceholderProps, mapProps: mapProps, mapExpandButtonIcon: mapExpandButtonIcon, mapExpandButtonText: mapExpandButtonText })))));
};
export default TrailDetail;

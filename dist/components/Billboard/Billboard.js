import React, { useId, lazy, Suspense } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import ClassicBillboard from './variants/ClassicBillboard';
import SlimBillboard from './variants/SlimBillboard';
import styles from './Billboard.module.css';
// Lazy load to avoid loading unless needed
const CarouselBillboard = lazy(() => import('./variants/CarouselBillboard'));
const VideoBillboard = lazy(() => import('./variants/VideoBillboard'));
const MosaicBillboard = lazy(() => import('./variants/MosaicBillboard'));
/**
 * Billboard displays data as a viewport-width image with a text overlay.
 */
const Billboard = ({ data, variant = 'classic', titleGraphic = undefined, video = undefined, className = '', ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['billboard', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    const titleID = useId();
    const firstDatum = Array.isArray(data) ? data[0] : data;
    const dataArray = Array.isArray(data) ? data : [data];
    const propsSansPhotoCredit = { ...otherProps };
    delete propsSansPhotoCredit.photoCredit;
    switch (variant) {
        case 'slim':
            return (React.createElement(ErrorBoundary, { name: 'Slim Billboard' },
                React.createElement(SlimBillboard, { ref: ref, className: classes, data: firstDatum, titleID: titleID, ...otherProps })));
        case 'carousel':
            return (React.createElement(ErrorBoundary, { name: 'Carousel Billboard' },
                React.createElement(Suspense, { fallback: React.createElement("div", null) },
                    React.createElement(CarouselBillboard, { ref: ref, className: classes, data: dataArray, titleID: titleID, ...propsSansPhotoCredit }))));
        case 'video':
            return (React.createElement(ErrorBoundary, { name: 'Video Billboard' },
                React.createElement(Suspense, { fallback: React.createElement("div", null) },
                    React.createElement(VideoBillboard, { ref: ref, className: classes, data: firstDatum, titleID: titleID, titleGraphic: titleGraphic, video: video, ...otherProps }))));
        case 'mosaic':
            return (React.createElement(ErrorBoundary, { name: 'Mosaic Billboard' },
                React.createElement(Suspense, { fallback: React.createElement("div", null) },
                    React.createElement(MosaicBillboard, { ref: ref, className: classes, data: dataArray, titleID: titleID, ...propsSansPhotoCredit }))));
        default:
            return (React.createElement(ErrorBoundary, { name: 'Classic Billboard' },
                React.createElement(ClassicBillboard, { ref: ref, className: classes, data: firstDatum, titleID: titleID, ...otherProps })));
    }
};
export default Billboard;

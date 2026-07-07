import React from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import ImageTidbit from '../ImageTidbit';
import { Text } from '../Text';
import styles from './YouMayAlsoLike.module.css';
/**
 * A component that shows up to the `maxResults` number of related content in the ImageTidbit format.
 *
 * - `--ymal-display-override`: Adjusts the diplay of the whole component.
 * - `--ymal-flex-direction-override`: Adjusts the flex-direction of the whole component.
 * - `--ymal-gap-override`: Adjusts the gap of the whole component.
 *
 *
 * - `--ymal-content-display-override`: Adjusts the diplay of the content / tidbit portion of the component.
 * - `--ymal-content-flex-direction-override`: Adjusts the flex direction of the content / tidbit portion of the component.
 * - `--ymal-content-grid-template-override`: Adjusts the grid template of the content / tidbit portion of the component.
 * - `--ymal-content-gap-override`: Adjusts the diplay of the content / tidbit portion of the component.
 *
 *
 * - `--ymal-title-font-size-override`: Adjusts the font size of the heading title.
 * - `--ymal-title-line-height-override`: Adjusts the line height of the heading title.
 * - `--ymal-title-letter-spacing-override`: Adjusts the letter spacing of the heading title.
 * - `--ymal-title-font-weight-override`: Adjusts the font weight of the heading title.
 */
const YouMayAlsoLike = ({ slides, title, heading = 3, maxResults, fullwidth, className = '', ref, ...otherProps }) => {
    var _a, _b, _c;
    const classes = getClasses({
        classes: [
            'you-may-also-like',
            fullwidth ? 'full-width' : 'contained-width',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    let max = maxResults;
    if (!slides || !Array.isArray(slides) || slides.length < 1) {
        if (typeof process !== 'undefined' &&
            ((_a = process === null || process === void 0 ? void 0 : process.env) === null || _a === void 0 ? void 0 : _a.NODE_ENV) !== 'production') {
            // eslint-disable-next-line no-console
            console.warn(`There should be at least one data object in an array in order to render.`);
        }
        return React.createElement("div", null);
    }
    if (typeof maxResults !== 'number' || Number.isNaN(maxResults)) {
        if (typeof process !== 'undefined' &&
            ((_b = process === null || process === void 0 ? void 0 : process.env) === null || _b === void 0 ? void 0 : _b.NODE_ENV) !== 'production') {
            // eslint-disable-next-line no-console
            console.warn(`maxResults must be a number, if provided. maxResults has been cleared.`);
        }
        max = undefined;
    }
    if (maxResults !== undefined && maxResults < 1) {
        if (typeof process !== 'undefined' &&
            ((_c = process === null || process === void 0 ? void 0 : process.env) === null || _c === void 0 ? void 0 : _c.NODE_ENV) !== 'production') {
            // eslint-disable-next-line no-console
            console.warn(`maxResults can not be less than 1. maxResults has been set to 1.`);
        }
        max = 1;
    }
    const slicedData = slides.slice(0, max);
    return (React.createElement(ErrorBoundary, { name: 'You May Also Like' },
        React.createElement("div", { ref: ref, className: classes, ...otherProps },
            React.createElement(Text, { className: styles.title, as: `h${heading}` }, title),
            React.createElement("div", { className: styles['content-wrapper'] }, slicedData === null || slicedData === void 0 ? void 0 : slicedData.map((tidbit) => (React.createElement("div", { key: tidbit.id, className: styles['ymal-tidbit'] },
                React.createElement(ImageTidbit, { ...tidbit, heading: tidbit.heading, hidePhotoCredit: tidbit.hidePhotoCredit }))))))));
};
export default YouMayAlsoLike;

import React from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import Image from '../Image';
import DateComponent from '../Date';
import Link, { WrapLink } from '../Link';
import LineClamp from '../LineClamp';
import { Text } from '../Text';
import styles from './CoverBanner.module.css';
/**
 * The `CoverBanner` component displays an image and information together in set layouts.
 *
 * The following are some classes and CSS variables can be utilized for easy conditional rendering / to override default styles:
 * - `.image-wrapper` class for the image.
 * - `.content-wrapper` class for the text content.
 *
 *
 * - `--display-banner-override` overrides the display type of the entire banner.
 * - `--grid-template-columns-banner` overrides the grid template columns of the entire banner.
 * - `--grid-template-rows-banner` overrides the grid template rows of the entire banner.
 * - `--gap-banner` overrides the gap of the entire banner.
 * - `--banner-padding-inline-override` overrides the inline padding of the entire banner when not set to `fullwidth`.
 * - `--banner-max-width-override` overrides the max-width of the entire banner when not set to `fullwidth`.
 *
 *
 * - `--grid-row-content` overrides grid row for the content.
 * - `--grid-column-content` overrides grid column for the content.
 *
 * - `--border-radius-content` overrides the border radius of the content for the cover variant.
 * - `--margin-inline-content` & `--margin-inline-content` overrides the margin of the content for the cover variant.
 * - `--padding-content` overrides the padding of the content for the cover variant.
 * - `--align-self-content` overrides the alignment of the content in the grid for the cover variant.
 * - `--justify-self-content` overrides the justification of the content in the grid for the cover variant.
 * - `--max-width-content` overrides the max-width of the content in the grid for the cover variant.
 * - `--background-color-content` overrides the background color of the content for the cover variant.
 *
 *
 * - `--grid-row-image` overrides grid row for the image.
 * - `--grid-column-image` overrides grid column for the image.
 * - `--width-image-wrapper` overrides width for the image.
 * - `--border-radius-image` overrides border radius for the image.
 *
 *
 * - `--font-size-title-override` overrides font size of the title.
 * - `--line-height-title-override` overrides line height of the title.
 * - `--letter-spacing-title-override` overrides letter spacing of the title.
 *
 *
 * - `--font-size-description-override` overrides font size of the description.
 * - `--line-height-description-override` overrides line height of the description.
 * - `--letter-spacing-description-override` overrides letter spacing of the description.
 */
const CoverBanner = ({ title, image, link, description, displayDate, heading = 3, fullwidth, buttonText, className = '', ref, ...args }) => {
    const classes = getClasses({
        classes: [
            'cover-banner',
            fullwidth ? 'full-width' : 'contained-width',
            displayDate !== undefined ? 'with-date' : '',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    return (React.createElement(ErrorBoundary, { name: 'Cover Banner' },
        React.createElement("article", { ref: ref, className: classes, ...args },
            React.createElement("div", { className: styles['image-wrapper'] },
                React.createElement(Image, { className: styles['img-cont'], sources: image.sources, defaultSource: image.defaultSource, altText: image.altText, id: image.id })),
            React.createElement("div", { className: styles['content-wrapper'] },
                displayDate !== undefined && (React.createElement("div", { className: styles['date-wrapper'] },
                    React.createElement(DateComponent, { className: styles['date-box'], variant: 'sticker', sizeVariant: 'sm', date: displayDate }))),
                React.createElement(WrapLink, { className: styles['title-wraplink'], link: !buttonText && (link === null || link === void 0 ? void 0 : link.url)
                        ? { url: link === null || link === void 0 ? void 0 : link.url }
                        : undefined },
                    React.createElement(Text, { className: styles.title, as: `h${heading}`, weight: 'semibold', variant: 'displayXs' }, title)),
                React.createElement(LineClamp, { className: styles['description-wrapper'], maxLine: 7 },
                    React.createElement(Text, { className: styles.description, variant: 'bodySm', weight: 'regular' }, description)),
                buttonText && (link === null || link === void 0 ? void 0 : link.url) !== undefined && (React.createElement(Link, { className: styles['banner-link-btn'], to: { url: link.url }, variant: 'primary', size: 'medium' },
                    React.createElement("span", null, buttonText)))))));
};
export default CoverBanner;

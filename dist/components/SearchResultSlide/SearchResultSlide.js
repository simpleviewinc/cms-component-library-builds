import React from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import { WrapLink } from '../Link';
import { Text } from '../Text';
import LineClamp from '../LineClamp';
import SlideMedia from '../SlideMedia';
import { injectDangerousHtml } from '../../utils/utils';
import styles from './SearchResultSlide.module.css';
/**
 * Search Result Slide displays a clickable search result
 *
 * CSS Variables:
 * - `--search-result-slide-padding-inline`: Override inline padding (disabled when `fullwidth` is `true`)
 * - `--search-result-slide-max-width`: Override max width (disabled when `fullwidth` is `true`)
 * - `--search-result-slide-img-border-radius`: Override the image border radius
 */
const SearchResultSlide = ({ image, heading = 2, title, description, pageType, link, allowUserSelectText = true, fullwidth = false, className = '', ref, ...otherProps }) => {
    var _a;
    const classes = getClasses({
        classes: [
            'search-result-slide',
            fullwidth ? 'fullwidth' : 'contained-width',
            allowUserSelectText ? 'allow-user-select-text' : '',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    const consoleEnabled = typeof process !== 'undefined' &&
        ((_a = process === null || process === void 0 ? void 0 : process.env) === null || _a === void 0 ? void 0 : _a.NODE_ENV) !== 'production';
    if (!title || !link) {
        if (consoleEnabled) {
            /* eslint-disable no-console */
            if (!title) {
                console.warn('SearchResultSlide: Missing title, will not render');
            }
            if (!link) {
                console.warn('SearchResultSlide: Missing link, will not render');
            }
            /* eslint-enable no-console */
        }
        return null;
    }
    let pathname;
    try {
        if (link.display) {
            pathname = link.display;
        }
        else {
            let baseUrl = 'https://simpleviewinc.com';
            if (typeof window !== 'undefined') {
                baseUrl = `${window.location.protocol}//${window.location.hostname}${window.location.port
                    ? `:${window.location.port}`
                    : ''}`;
            }
            const url = new URL(link.url, baseUrl);
            pathname = url.pathname;
        }
    }
    catch (e) {
        if (consoleEnabled) {
            // eslint-disable-next-line no-console
            console.error('SearchResultSlide: Invalid URL provided, will not render', e);
        }
        return null;
    }
    return (React.createElement(ErrorBoundary, { name: 'SearchResultSlide' },
        React.createElement("div", { ref: ref, className: classes, ...otherProps },
            !!image && (React.createElement("div", { className: `img-wrapper ${styles['img-wrapper']}` },
                React.createElement(SlideMedia, { id: image.id, asset: {
                        type: 'image',
                        ...image,
                    } }))),
            React.createElement("div", { className: `content ${styles.content}` },
                React.createElement(WrapLink, { className: `title-link ${styles['title-link']}`, link: link },
                    React.createElement(Text, { as: `h${heading}`, variant: 'displayXs', weight: 'semibold', className: `title ${styles.title}`, ...injectDangerousHtml(title) })),
                React.createElement("div", { className: `meta ${styles.meta}` },
                    !!pageType && (React.createElement(Text, { as: 'span', variant: 'bodyXs', weight: 'bold', className: `page-type ${styles['page-type']}` }, pageType)),
                    ' ',
                    React.createElement(Text, { as: 'span', variant: 'bodyXs', weight: 'medium', className: `path ${styles.path}` },
                        ' ',
                        "-",
                        ' ',
                        React.createElement("span", { ...injectDangerousHtml(pathname) }))),
                React.createElement(LineClamp, { maxLine: 3, className: styles['description-clamp'] },
                    React.createElement(Text, { as: 'p', className: `description ${styles.description}`, variant: 'bodyMd', weight: 'regular', ...injectDangerousHtml(description) }))))));
};
export default SearchResultSlide;

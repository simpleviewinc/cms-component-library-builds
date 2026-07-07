import React from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import Image from '../Image';
import { Text } from '../Text';
import { WrapLink } from '../Link';
import styles from './FooterHighlights.module.css';
/**
 * Footer Highlights displays up to 3 slides above the footer.
 *
 * CSS Variables:
 * - `--footer-highlights-slide-media-bg`: The background gradient over the image
 * - `--footer-highlights-padding-inline`: Inline padding of the slide content
 * - `--footer-highlights-padding-block`: Block padding of the slide content
 * - `--footer-highlights-icon-gap`: Gap between the icon and text content
 * - `--footer-highlights-slide-gap`: Gap between slides
 * - `--footer-highlights-description-max-width`: Maximum width of the description text
 */
const FooterHighlights = ({ slides, className = '', ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['footer-highlights', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    if (typeof process !== 'undefined' &&
        process.env.NODE_ENV !== 'production') {
        if (!slides || !(slides === null || slides === void 0 ? void 0 : slides.length)) {
            // eslint-disable-next-line no-console
            console.warn('FooterHighlights: No slides provided, nothing to render');
        }
        if ((slides === null || slides === void 0 ? void 0 : slides.length) > 3) {
            // eslint-disable-next-line no-console
            console.warn('FooterHighlights: More than 3 slides provided, only rendering the first 3');
        }
    }
    if (!slides || !(slides === null || slides === void 0 ? void 0 : slides.length)) {
        return null;
    }
    return (React.createElement(ErrorBoundary, { name: 'FooterHighlights' },
        React.createElement("div", { ref: ref, className: classes, ...otherProps }, slides.slice(0, 3).map((slide) => {
            var _a, _b;
            return (React.createElement("article", { key: slide.title + slide.description, className: `slide ${styles.slide}` },
                React.createElement("div", { className: `content ${styles.content}` },
                    !!slide.icon && (React.createElement("div", { className: `icon-cont ${styles['icon-cont']}` }, slide.icon)),
                    React.createElement("div", { className: `text-content ${styles['text-content']}` },
                        !!slide.title && (React.createElement(WrapLink, { className: `title-wrapper ${styles['title-wrapper']}`, link: slide.link },
                            React.createElement(Text, { as: `h${slide.heading || 2}`, variant: 'displayXs', weight: 'bold', className: `title ${styles.title}` }, slide.title))),
                        !!slide.description && (React.createElement(Text, { as: 'p', variant: 'textMd', weight: 'medium', className: `description ${styles.description}` }, slide.description)))),
                !!((_a = slide.image) === null || _a === void 0 ? void 0 : _a.id) && (React.createElement("div", { className: `img-cont ${styles['img-cont']}` },
                    React.createElement(Image, { id: slide.image.id, className: `image-slide ${styles['image-slide']}`, sources: slide.image.sources, defaultSource: slide.image.defaultSource, altText: (_b = slide.image) === null || _b === void 0 ? void 0 : _b.altText, loading: slide.image.loading })))));
        }))));
};
export default FooterHighlights;

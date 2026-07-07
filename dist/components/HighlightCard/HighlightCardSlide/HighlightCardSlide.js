import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import LineClamp from '../../LineClamp';
import Image from '../../Image';
import DateComponent from '../../Date';
import Link, { WrapLink } from '../../Link';
import ErrorBoundary from '../../ErrorBoundary';
import styles from './HighlightCardSlide.module.css';
/**
 * The Highlight Card Slide component displays data as an image followed by text content. If a link is passed in, the entire card is clickable. Intended to be used in the `HighlightCards` component.
 */
const HighlightCardSlide = ({ title, description, date, image, aspectRatio = [170, 96], buttonText, url, heading = 3, className = '', style = {}, ref, ...otherProps }) => {
    const classes = getClasses({
        classes: [
            'highlight-card-slide',
            url ? 'has-link' : '',
            'slide',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    const aspect = aspectRatio[0] / aspectRatio[1];
    return (React.createElement(ErrorBoundary, { name: 'Highlight Card Slide' },
        React.createElement("article", { className: classes, ref: ref, style: {
                '--image-aspect': `${aspect}`,
                ...style,
            }, ...otherProps },
            React.createElement("div", { className: styles['content-wrapper'] },
                React.createElement(WrapLink, { className: styles['title-wraplink'], link: !buttonText && url ? { url } : undefined },
                    React.createElement(Text, { className: styles.title, as: `h${heading}`, weight: 'semibold', variant: 'textMd' }, title)),
                React.createElement(LineClamp, { className: styles['description-wrapper'], maxLine: 4 },
                    React.createElement(Text, { className: styles.description, variant: 'bodySm', weight: 'regular' }, description)),
                buttonText && url && (React.createElement(Link, { className: styles['highlight-card-link'], to: { url }, variant: 'primary' },
                    React.createElement("span", null, buttonText)))),
            React.createElement("div", { className: styles['image-wrapper'] },
                !!image && (React.createElement(Image, { sources: image.sources, defaultSource: image.defaultSource, altText: image.altText, id: image.id })),
                !!date && (React.createElement("div", { className: styles['date-wrapper'] },
                    React.createElement(DateComponent, { className: styles['date-box'], variant: 'sticker', sizeVariant: 'xs', date: date })))))));
};
export default HighlightCardSlide;

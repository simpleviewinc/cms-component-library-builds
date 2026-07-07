import React, { useId } from 'react';
import { getClasses } from '../../lib/componentLib';
import { WrapLink } from '../Link';
import { Text } from '../Text';
import Rating from '../Rating';
import SlideMedia from '../SlideMedia';
import LineClamp from '../LineClamp';
import styles from './MapPinSlide.module.css';
/**
 * MapPinSlide displays data as an image next to text. It is intended for use with the `Map` component.
 */
const MapPinSlide = ({ title, heading = 3, subtitle, averageRate, websiteUrl, rating, asset, className = '', ref, ...otherProps }) => {
    const id = useId();
    const classes = getClasses({
        classes: [
            'map-pin-slide',
            ...className.trim().split(' '),
            averageRate ? 'booking' : '',
        ],
        cssModules: [styles],
    });
    return (React.createElement("div", { className: classes, ref: ref, "aria-labelledby": `${id}_title`, ...otherProps },
        React.createElement("div", { className: styles.details },
            React.createElement(WrapLink, { link: websiteUrl ? { url: websiteUrl } : undefined, className: styles['wrap-link'] },
                React.createElement(Text, { className: styles['map-pin-slide-title'], id: `${id}_title`, as: `h${heading}`, variant: 'textSm', weight: 'semibold' }, title)),
            averageRate && (React.createElement("p", { className: styles['meta-text-booking'] },
                React.createElement("span", { className: styles['average-price'] },
                    "$",
                    averageRate),
                ' ',
                "avg. rate")),
            subtitle && (React.createElement(LineClamp, { maxLine: 2 },
                React.createElement("p", { className: styles['meta-text'] }, subtitle))),
            rating && (React.createElement(Rating, { className: styles.rating, rating: rating.rating, ratingLink: rating.link, ratingType: 'tripAdvisor', tripAdvisorRatingImageUrl: rating.image }))),
        asset && (React.createElement(SlideMedia, { asset: { ...asset, type: 'image' }, aspectRatio: [1, 1] }))));
};
export default MapPinSlide;

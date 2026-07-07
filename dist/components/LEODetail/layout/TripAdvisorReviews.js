import React from 'react';
import { faChevronRight } from '@fortawesome/pro-regular-svg-icons';
import ErrorBoundary from '../../ErrorBoundary';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import Rating from '../../Rating';
import { WrapLink } from '../../Link';
import Icon from '../../Icon';
import styles from '../LEODetail.module.css';
const TripAdvisorReviews = ({ rating, rankText, reviewCount, reviewLink, ratingImage, className = '', ref, ...otherProps }) => {
    const classes = getClasses({
        classes: [
            'tripadvisor-reviews',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    return (React.createElement(ErrorBoundary, { name: 'TripAdvisor Reviews' }, rating && (React.createElement("div", { ref: ref, className: classes, ...otherProps },
        React.createElement("div", { className: styles.tripadvisor },
            React.createElement(Rating, { rating: rating, tripAdvisorRatingImageUrl: ratingImage, ratingLink: reviewLink }),
            rankText && (React.createElement(Text, { variant: 'textSm', weight: 'medium' }, rankText)),
            reviewLink && reviewCount !== undefined && (React.createElement(WrapLink, { className: styles['reviews-link'], link: {
                    url: reviewLink,
                } },
                React.createElement(Text, { as: 'div', variant: 'textSm', weight: 'medium' },
                    reviewCount,
                    " Reviews",
                    React.createElement(Icon, { def: faChevronRight, iconSize: 'sm' })))))))));
};
export default TripAdvisorReviews;

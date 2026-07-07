import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import LEOSlideLayout from '../layout/LEOSlideLayout';
import { Text } from '../../Text';
import Rating from '../../Rating';
import LEOSlideMapButton from './LEOSlideMapButton';
import styles from '../LEOSlide.module.css';
const AttractionSlide = ({ id, category, region, tripAdvisor, onViewOnMapClick, className = '', ...otherProps }) => {
    const classes = getClasses({
        classes: [
            'leo-slide-attraction',
            'attraction',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    return (React.createElement(LEOSlideLayout, { id: id, favoritesKey: 'attraction', ...otherProps, className: classes },
        region && (React.createElement(Text, { className: styles['meta-text'], as: 'p', variant: 'textSm', weight: 'medium' }, region.title)),
        category && (React.createElement(Text, { className: styles['meta-text'], as: 'p', variant: 'textSm', weight: 'medium' }, category.title)),
        !!(tripAdvisor === null || tripAdvisor === void 0 ? void 0 : tripAdvisor.rating) && (React.createElement(Rating, { className: styles.rating, rating: tripAdvisor.rating, ratingLink: tripAdvisor.reviewLink, tripAdvisorRatingImageUrl: tripAdvisor.ratingImage })),
        id && onViewOnMapClick && (React.createElement(LEOSlideMapButton, { id: id, onViewOnMapClick: onViewOnMapClick }))));
};
export default AttractionSlide;

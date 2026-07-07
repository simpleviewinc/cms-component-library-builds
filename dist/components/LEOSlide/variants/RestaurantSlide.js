import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import LEOSlideLayout from '../layout/LEOSlideLayout';
import LEOSlideMapButton from './LEOSlideMapButton';
import { Text } from '../../Text';
import Rating from '../../Rating';
import PriceScale from '../../PriceScale';
import slideStyles from '../LEOSlide.module.css';
import styles from './RestaurantSlide.module.css';
import LEOSlideBulletItems from '../LEOSlideBulletItems/LEOSlideBulletItems';
const RestaurantSlide = ({ id, category, region, tripAdvisor, price, onViewOnMapClick, bulletItems, className = '', ...otherProps }) => {
    const classes = getClasses({
        classes: [
            'leo-slide-restaurant',
            'restaurant',
            ...className.trim().split(' '),
        ],
        cssModules: [styles, slideStyles],
    });
    return (React.createElement(LEOSlideLayout, { id: id, favoritesKey: 'restaurant', ...otherProps, className: classes },
        category && (React.createElement(Text, { className: slideStyles['meta-text'], as: 'p', variant: 'textSm', weight: 'medium' }, category.title)),
        region && (React.createElement(Text, { className: slideStyles['meta-text'], as: 'p', variant: 'textSm', weight: 'medium' }, region.title)),
        !!(tripAdvisor === null || tripAdvisor === void 0 ? void 0 : tripAdvisor.rating) && (React.createElement(Rating, { className: styles.rating, rating: tripAdvisor.rating, ratingLink: tripAdvisor.reviewLink, tripAdvisorRatingImageUrl: tripAdvisor.ratingImage })),
        price && (React.createElement(PriceScale, { level: price, variant: 'textSm', weight: 'medium' })),
        id && onViewOnMapClick && (React.createElement(LEOSlideMapButton, { id: id, onViewOnMapClick: onViewOnMapClick })),
        bulletItems && (React.createElement(LEOSlideBulletItems, { bulletItems: bulletItems, className: styles.amenities }))));
};
export default RestaurantSlide;

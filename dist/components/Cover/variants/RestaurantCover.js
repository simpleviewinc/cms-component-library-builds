import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import CoverLayoutTemplate from './CoverLayoutTemplate';
import Rating from '../../Rating';
import { Text } from '../../Text';
import PriceScale from '../../PriceScale';
import styles from '../Cover.module.css';
import Sticker from '../../Sticker';
const RestaurantCover = ({ heading = 2, className = '', favoritesKey = 'listing', category, region, rating, price, ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['cover-restaurant', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(CoverLayoutTemplate, { ref: ref, heading: heading, sticker: category && (React.createElement(Sticker, { className: styles['cover-tag'], colorVariant: 'brand', size: 'small', title: category.title })), className: classes, favoritesKey: favoritesKey, ...otherProps },
        (region === null || region === void 0 ? void 0 : region.title) && (React.createElement(Text, { as: 'p', variant: 'textXs', weight: 'medium' }, region.title)),
        rating && (React.createElement(Rating, { className: styles['cover-rating'], rating: rating.rating, colorVariant: 'white', tripAdvisorRatingImageUrl: rating.image, ratingLink: rating.link })),
        price && (React.createElement(PriceScale, { className: styles['cover-price'], level: price, variant: 'textXs', weight: 'medium' }))));
};
export default RestaurantCover;

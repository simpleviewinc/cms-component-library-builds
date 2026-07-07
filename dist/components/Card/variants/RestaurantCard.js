import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import CardLayoutTemplate from './CardLayoutTemplate';
import Rating from '../../Rating';
import PriceScale from '../../PriceScale';
import Sticker from '../../Sticker';
import styles from '../Card.module.css';
const RestaurantCard = ({ region, rating, category, price, heading = 2, favoritesKey = 'listing', className = '', ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['card-restaurant', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    const hasDetailList = !!region || !!rating || !!price;
    return (React.createElement(CardLayoutTemplate, { ref: ref, heading: heading, sticker: category && (React.createElement(Sticker, { className: styles['card-tag'], colorVariant: 'brand', size: 'medium', title: category.title })), favoritesKey: favoritesKey, ...otherProps, className: classes }, hasDetailList && (React.createElement(React.Fragment, null,
        !!region && (React.createElement(Text, { className: styles.region, variant: 'textXs', weight: 'medium' }, region.title)),
        !!rating && (React.createElement(Rating, { className: styles.rating, rating: rating.rating, ratingLink: rating.link, tripAdvisorRatingImageUrl: rating.image })),
        !!price && (React.createElement(PriceScale, { className: styles['price-scale'], variant: 'textXs', weight: 'medium', level: price }))))));
};
export default RestaurantCard;

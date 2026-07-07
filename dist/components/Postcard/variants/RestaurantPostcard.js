import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import Rating from '../../Rating';
import PriceScale from '../../PriceScale';
import PostcardLayout from '../layout/PostcardLayout';
import styles from './RestaurantPostcard.module.css';
const RestaurantPostcard = ({ heading, className = '', favoritesKey = 'listing', category, region, rating, price, ref, ...otherProps }) => {
    const classes = getClasses({
        classes: [
            'restaurant',
            'postcard-restaurant',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    return (React.createElement(PostcardLayout, { ref: ref, className: classes, heading: heading, favoritesKey: favoritesKey, ...otherProps },
        React.createElement("div", { className: styles['text-content'] },
            category && (React.createElement(Text, { variant: 'textSm', className: styles.subcat }, category.title)),
            region && (React.createElement(Text, { variant: 'textSm', className: styles.region }, region.title)),
            rating && (React.createElement(Rating, { className: styles.rating, rating: rating.rating, tripAdvisorRatingImageUrl: rating.image, ratingLink: rating.link })),
            price && (React.createElement(Text, { variant: 'textSm', className: styles['price-scale'] },
                React.createElement(PriceScale, { level: price }))))));
};
export default RestaurantPostcard;

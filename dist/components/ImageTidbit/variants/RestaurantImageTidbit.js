import React from 'react';
import ImageTidbitLayoutTemplate from './ImageTidbitLayoutTemplate';
import { getClasses } from '../../../lib/componentLib';
import PriceScale from '../../PriceScale';
import Rating from '../../Rating';
import { Text } from '../../Text';
import styles from '../ImageTidbit.module.css';
const RestaurantImageTidbit = ({ heading = 2, className = '', favoritesKey = 'listing', category, rating, price, ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['restaurant', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(ImageTidbitLayoutTemplate, { className: classes, heading: heading, ref: ref, favoritesKey: favoritesKey, ...otherProps },
        category && (React.createElement(Text, { className: `${styles['meta-text']} ${styles.category}`, variant: 'textSm', weight: 'medium' }, category.title)),
        price && (React.createElement(PriceScale, { className: styles['price-scale'], variant: 'textSm', weight: 'medium', level: price })),
        rating && (React.createElement(Rating, { className: styles.rating, rating: rating.rating, ratingLink: rating.link, tripAdvisorRatingImageUrl: rating.image }))));
};
export default RestaurantImageTidbit;

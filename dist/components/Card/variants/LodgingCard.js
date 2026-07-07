import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import CardLayoutTemplate from './CardLayoutTemplate';
import Rating from '../../Rating';
import Sticker from '../../Sticker';
import styles from '../Card.module.css';
const LodgingCard = ({ category, rating, region, credit, favoritesKey = 'listing', className = '', ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['card-lodging', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    const hasDetailList = !!category || !!rating;
    return (React.createElement(CardLayoutTemplate, { ref: ref, sticker: region && (React.createElement(Sticker, { className: styles['card-tag'], colorVariant: 'brand', size: 'medium', title: region.title })), credit: credit, favoritesKey: favoritesKey, ...otherProps, className: classes }, hasDetailList && (React.createElement(React.Fragment, null,
        category && (React.createElement(Text, { className: styles.subcat, variant: 'textXs', weight: 'medium' }, category.title)),
        !!rating && (React.createElement(Rating, { className: styles.rating, rating: rating.rating, ratingLink: rating.link, tripAdvisorRatingImageUrl: rating.image }))))));
};
export default LodgingCard;

import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import CardLayoutTemplate from './CardLayoutTemplate';
import Rating from '../../Rating';
import Sticker from '../../Sticker';
import styles from '../Card.module.css';
const AttractionCard = ({ region, category, rating, favoritesKey = 'listing', heading = 2, className = '', ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['card-attraction', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    const hasDetailList = !!region || !!category || !!rating;
    return (React.createElement(CardLayoutTemplate, { ref: ref, heading: heading, sticker: category && (React.createElement(Sticker, { className: styles['card-tag'], colorVariant: 'brand', size: 'medium', title: category.title })), favoritesKey: favoritesKey, ...otherProps, className: classes }, hasDetailList && (React.createElement(React.Fragment, null,
        !!region && (React.createElement(Text, { className: styles.region, variant: 'textXs', weight: 'medium' }, region.title)),
        !!rating && (React.createElement(Rating, { className: styles.rating, rating: rating.rating, ratingLink: rating.link, tripAdvisorRatingImageUrl: rating.image }))))));
};
export default AttractionCard;

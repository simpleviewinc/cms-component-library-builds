import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import Rating from '../../Rating';
import PostcardLayout from '../layout/PostcardLayout';
import styles from './LodgingPostcard.module.css';
const LodgingPostcard = ({ heading, className = '', favoritesKey = 'listing', region, rating, category, ref, ...otherProps }) => {
    const classes = getClasses({
        classes: [
            'lodging',
            'postcard-lodging',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    return (React.createElement(PostcardLayout, { ref: ref, className: classes, heading: heading, favoritesKey: favoritesKey, ...otherProps },
        React.createElement("div", { className: styles['text-content'] },
            region && (React.createElement(Text, { variant: 'textSm', className: styles.region }, region.title)),
            category && (React.createElement(Text, { variant: 'textSm', className: styles.subcat }, category.title)),
            rating && (React.createElement(Rating, { className: styles.rating, rating: rating.rating, tripAdvisorRatingImageUrl: rating.image, ratingLink: rating.link })))));
};
export default LodgingPostcard;

import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import PostcardLayout from '../layout/PostcardLayout';
import Rating from '../../Rating';
import { Text } from '../../Text';
import styles from './AttractionPostcard.module.css';
const AttractionPostcard = ({ heading = 2, className = '', favoritesKey = 'listing', region, rating, category, ref, ...otherProps }) => {
    const classes = getClasses({
        classes: [
            'attraction',
            'postcard-attraction',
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
export default AttractionPostcard;

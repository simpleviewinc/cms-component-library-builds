import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import CoverLayoutTemplate from './CoverLayoutTemplate';
import { Text } from '../../Text';
import Rating from '../../Rating';
import styles from '../Cover.module.css';
import Sticker from '../../Sticker';
const AttractionCover = ({ heading = 2, className = '', favoritesKey = 'listing', region, rating, category, ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['cover-attraction', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(CoverLayoutTemplate, { ref: ref, heading: heading, sticker: category && (React.createElement(Sticker, { className: styles['cover-tag'], colorVariant: 'brand', size: 'small', title: category.title })), favoritesKey: favoritesKey, className: classes, ...otherProps },
        region && (React.createElement(Text, { variant: 'textXs', weight: 'medium' }, region.title)),
        rating && (React.createElement(Rating, { className: styles['cover-rating'], rating: rating.rating, colorVariant: 'white', ratingLink: rating.link, tripAdvisorRatingImageUrl: rating.image }))));
};
export default AttractionCover;

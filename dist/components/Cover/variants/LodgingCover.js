import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import CoverLayoutTemplate from './CoverLayoutTemplate';
import { Text } from '../../Text';
import Rating from '../../Rating';
import styles from '../Cover.module.css';
import Sticker from '../../Sticker';
const LodgingCover = ({ heading = 2, className = '', favoritesKey = 'listing', region, rating, category, ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['cover-lodging', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(CoverLayoutTemplate, { ref: ref, heading: heading, sticker: region && (React.createElement(Sticker, { className: styles['cover-tag'], colorVariant: 'brand', size: 'small', title: region.title })), favoritesKey: favoritesKey, ...otherProps, className: classes },
        category && (React.createElement(Text, { variant: 'textXs', weight: 'medium' }, category.title)),
        rating && (React.createElement(Rating, { className: styles['cover-rating'], rating: rating.rating, colorVariant: 'white', tripAdvisorRatingImageUrl: rating.image, ratingLink: rating.link }))));
};
export default LodgingCover;

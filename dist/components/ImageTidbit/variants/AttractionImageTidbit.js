import React from 'react';
import ImageTidbitLayoutTemplate from './ImageTidbitLayoutTemplate';
import { getClasses } from '../../../lib/componentLib';
import Rating from '../../Rating';
import { Text } from '../../Text';
import styles from '../ImageTidbit.module.css';
const AttractionImageTidbit = ({ heading = 2, className = '', favoritesKey = 'listing', region, rating, ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['attraction', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(ImageTidbitLayoutTemplate, { className: classes, heading: heading, ref: ref, favoritesKey: favoritesKey, ...otherProps },
        region && (React.createElement(Text, { className: `${styles['meta-text']} ${styles.region}`, variant: 'textSm', weight: 'medium' }, region.title)),
        rating && (React.createElement(Rating, { className: styles.rating, rating: rating.rating, ratingLink: rating.link, tripAdvisorRatingImageUrl: rating.image }))));
};
export default AttractionImageTidbit;

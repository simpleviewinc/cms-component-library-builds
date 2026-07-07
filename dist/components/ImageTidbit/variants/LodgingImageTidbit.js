import React from 'react';
import ImageTidbitLayoutTemplate from './ImageTidbitLayoutTemplate';
import { getClasses } from '../../../lib/componentLib';
import Rating from '../../Rating';
import { Text } from '../../Text';
import styles from '../ImageTidbit.module.css';
const LodgingImageTidbit = ({ heading = 2, className = '', favoritesKey = 'listing', rating, category, ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['lodging', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(ImageTidbitLayoutTemplate, { className: classes, heading: heading, ref: ref, favoritesKey: favoritesKey, ...otherProps },
        category && (React.createElement(Text, { className: `${styles['meta-text']} ${styles.category}`, variant: 'textSm', weight: 'medium' }, category.title)),
        rating && (React.createElement(Rating, { className: styles.rating, rating: rating.rating, ratingLink: rating.link, tripAdvisorRatingImageUrl: rating.image }))));
};
export default LodgingImageTidbit;

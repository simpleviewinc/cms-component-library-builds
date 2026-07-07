import React from 'react';
import TidbitLayoutTemplate from './TidbitLayoutTemplate';
import { getClasses } from '../../../lib/componentLib';
import { WrapLink } from '../../Link';
import Rating from '../../Rating';
import styles from '../Tidbit.module.css';
const RestaurantTidbit = ({ heading = 2, className = '', category, rating, ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['restaurant', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(TidbitLayoutTemplate, { className: classes, heading: heading, metaTextTitle: category === null || category === void 0 ? void 0 : category.title, metaTextBody: rating && (React.createElement(WrapLink, { className: styles.rating, link: {
                url: rating.link,
                target: '_blank',
            } },
            React.createElement(Rating, { ratingType: 'tripAdvisor', tripAdvisorRatingImageUrl: rating.image, rating: rating.rating }))), ref: ref, ...otherProps }));
};
export default RestaurantTidbit;

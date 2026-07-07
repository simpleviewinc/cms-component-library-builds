import React, { useId } from 'react';
import { faStar as faStarSharpSolid } from '@fortawesome/sharp-solid-svg-icons';
import { faCircle as faCircleSolid } from '@fortawesome/pro-solid-svg-icons';
import { faStar as faStarRegular, faStarHalfStroke, } from '@fortawesome/sharp-regular-svg-icons';
import { faCircle as faCircleRegular, faCircleHalfStroke, } from '@fortawesome/pro-regular-svg-icons';
import { getClasses } from '../../lib/componentLib';
import Icon from '../Icon';
import { WrapLink } from '../Link';
import ErrorBoundary from '../ErrorBoundary';
import Image from '../Image';
import styles from './Rating.module.css';
/**
 * The Rating component returns a simple `<div>` tag with five icons in a row. The specified rating determines how many icons are filled.
 */
const Rating = ({ rating, ratingType = 'tripAdvisor', colorVariant = 'black', tripAdvisorRatingImageUrl = undefined, totalRatings = undefined, ratingLink, customIconShape, customLeadingImage, className = '', ref, ...props }) => {
    const imageID = useId();
    const iconID = useId();
    const classes = getClasses({
        classes: [
            'rating',
            ratingType,
            colorVariant,
            customIconShape === 'star' ? 'star' : 'circle',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    const sanitizedRating = (() => {
        if (rating < 1)
            return ratingType === 'tripAdvisor' ? 1 : 0.5; // there should never be a rating lower than 1 for Tripadvisor or lower than 0.5 for others
        if (rating > 5)
            return 5; // there should never be a rating greater than 5
        return Math.round(rating / 0.5) * 0.5;
    })();
    const fullRatings = Math.floor(sanitizedRating);
    const remainingEmptyRatings = Math.max(0, 5 - Math.ceil(sanitizedRating));
    const hasHalfRating = sanitizedRating % 1 !== 0;
    const iconShape = ratingType === 'viator' ||
        (ratingType === 'custom' && customIconShape === 'star')
        ? 'star'
        : 'circle';
    const showCustomLeadingImage = ratingType === 'custom' && customLeadingImage !== undefined;
    const showTotalRating = Boolean(ratingType !== 'tripAdvisor' &&
        totalRatings &&
        totalRatings > 0);
    const renderStars = () => {
        if (ratingType === 'tripAdvisor' && tripAdvisorRatingImageUrl) {
            return (React.createElement(Image, { className: styles['ta-rating-image'], defaultSource: {
                    url: tripAdvisorRatingImageUrl,
                }, altText: `Tripadvisor traveler rating: ${rating} out of 5`, id: imageID }));
        }
        const ratings = [];
        const sharedIconProps = {
            iconSize: iconShape === 'star' ? 'md' : 'sm',
            widthType: 'inherit',
            className: styles['rating-icon'],
        };
        for (let i = 0; i < fullRatings; i++) {
            ratings.push(React.createElement(Icon, { def: iconShape === 'star'
                    ? faStarSharpSolid
                    : faCircleSolid, key: `${iconID}-${i}`, ...sharedIconProps }));
        }
        if (hasHalfRating) {
            ratings.push(React.createElement(Icon, { def: iconShape === 'star'
                    ? faStarHalfStroke
                    : faCircleHalfStroke, key: `${iconID}-half`, ...sharedIconProps }));
        }
        for (let i = 0; i < remainingEmptyRatings; i++) {
            ratings.push(React.createElement(Icon, { def: iconShape === 'star'
                    ? faStarRegular
                    : faCircleRegular, key: `${iconID}-${i}-empty`, ...sharedIconProps }));
        }
        return ratings;
    };
    let ariaLabel = `${rating} rating`;
    if (ratingType === 'tripAdvisor')
        ariaLabel += ' with Trip Advisor';
    if (ratingType === 'viator')
        ariaLabel += ' with Viator';
    if (process.env.NODE_ENV !== 'production') {
        if (!rating ||
            typeof rating !== 'number' ||
            Number.isNaN(rating)) {
            // eslint-disable-next-line no-console
            console.error(`The Rating component requires, and will not display without, a valid number greater than zero for the rating value.`);
        }
        if (rating <= 0) {
            // eslint-disable-next-line no-console
            console.warn(`The rating value must be greater that 0. The rating will be set to ${ratingType === 'tripAdvisor' ? '1' : '0.5'}.`);
        }
        if (rating > 5) {
            // eslint-disable-next-line no-console
            console.warn(`The rating value must not be greater than 5. The rating will be set to 5.`);
        }
        if (ratingType === 'tripAdvisor' &&
            !tripAdvisorRatingImageUrl) {
            // eslint-disable-next-line no-console
            console.error('"tripAdvisorRatingImageUrl" is required when "ratingType" is set to "tripAdvisor"');
        }
    }
    if (!rating ||
        typeof rating !== 'number' ||
        Number.isNaN(rating) ||
        (ratingType === 'tripAdvisor' && !tripAdvisorRatingImageUrl)) {
        return null;
    }
    return (React.createElement(ErrorBoundary, { name: 'Rating' },
        React.createElement("div", { ref: ref, className: classes, ...props },
            !ratingLink && (React.createElement("span", { className: 'sr-only' }, ariaLabel)),
            React.createElement(WrapLink, { className: styles.rating, "aria-label": ariaLabel, link: ratingLink
                    ? {
                        url: ratingLink,
                        target: '_blank',
                    }
                    : undefined },
                showCustomLeadingImage && customLeadingImage,
                React.createElement("span", { className: styles['rating-icons'] }, renderStars()),
                showTotalRating && (React.createElement("span", { className: styles['total-ratings'] }, totalRatings === null || totalRatings === void 0 ? void 0 : totalRatings.toLocaleString()))))));
};
export default Rating;

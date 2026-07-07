import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import LEOSlideLayout from '../layout/LEOSlideLayout';
import LEOSlideMapButton from './LEOSlideMapButton';
import { Text } from '../../Text';
import Rating from '../../Rating';
import LEOSlideBookingContent from '../LEOSlideBookingContent/LEOSlideBookingContent';
import slideStyles from '../LEOSlide.module.css';
import styles from './LodgingSlide.module.css';
import LEOSlideBulletItems from '../LEOSlideBulletItems/LEOSlideBulletItems';
const LodgingSlide = ({ id, booking, region, category, tripAdvisor, bulletItems, onViewOnMapClick, rateLabel = 'Starting At', className = '', ...otherProps }) => {
    const classes = getClasses({
        classes: [
            'leo-slide-lodging',
            'lodging',
            booking ? 'booking' : '',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    return (React.createElement(LEOSlideLayout, { id: id, className: classes, contentRight: booking && (React.createElement(LEOSlideBookingContent, { booking: booking, rateLabel: rateLabel })), favoritesKey: 'lodging', ...otherProps },
        region && (React.createElement(Text, { className: slideStyles['meta-text'], as: 'p', variant: 'textSm', weight: 'medium' }, region.title)),
        category && (React.createElement(Text, { className: slideStyles['meta-text'], as: 'p', variant: 'textSm', weight: 'medium' }, category.title)),
        !!(tripAdvisor === null || tripAdvisor === void 0 ? void 0 : tripAdvisor.rating) && (React.createElement(Rating, { className: slideStyles.rating, rating: tripAdvisor.rating, ratingLink: tripAdvisor.reviewLink, tripAdvisorRatingImageUrl: tripAdvisor.ratingImage })),
        id && onViewOnMapClick && (React.createElement(LEOSlideMapButton, { id: id, onViewOnMapClick: onViewOnMapClick })),
        bulletItems && (React.createElement(LEOSlideBulletItems, { bulletItems: bulletItems, className: styles.amenities }))));
};
export default LodgingSlide;

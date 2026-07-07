import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import LEOSlideLayout from '../layout/LEOSlideLayout';
import { Text } from '../../Text';
import OfferDateValid from '../../OfferDateValid';
import { WrapLink } from '../../Link';
import styles from '../LEOSlide.module.css';
const OfferSlide = ({ listing, startDate, endDate, className = '', ...otherProps }) => {
    const classes = getClasses({
        classes: [
            'leo-slide-offer',
            'offer',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    const listingText = listing && (React.createElement(Text, { className: styles['meta-text'], as: 'p', variant: 'textSm', weight: 'medium' }, listing.title));
    return (React.createElement(LEOSlideLayout, { favoritesKey: 'offer', ...otherProps, className: classes },
        listingText &&
            (listing.url ? (React.createElement(WrapLink, { className: styles.location, link: {
                    url: listing.url,
                } }, listingText)) : (listingText)),
        (startDate || endDate) && (React.createElement(Text, { className: styles['meta-text'], as: 'p', variant: 'textSm', weight: 'medium' },
            React.createElement(OfferDateValid, { startDate: startDate, endDate: endDate })))));
};
export default OfferSlide;

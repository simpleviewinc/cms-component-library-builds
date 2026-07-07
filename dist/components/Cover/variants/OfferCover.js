import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import CoverLayoutTemplate from './CoverLayoutTemplate';
import { Text } from '../../Text';
import OfferDateValid from '../../OfferDateValid';
import styles from '../Cover.module.css';
import { WrapLink } from '../../Link';
const OfferCover = ({ heading = 2, className = '', favoritesKey = 'offer', listing, startDate, endDate, ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['cover-offer', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(CoverLayoutTemplate, { ref: ref, heading: heading, favoritesKey: favoritesKey, ...otherProps, className: classes },
        listing && (React.createElement(WrapLink, { link: listing.url ? { url: listing.url } : undefined },
            React.createElement(Text, { className: styles['listing-title'], variant: 'textXs', weight: 'medium' }, listing.title))),
        startDate && endDate && (React.createElement(Text, { variant: 'textXs', weight: 'medium' },
            React.createElement(OfferDateValid, { startDate: startDate, endDate: endDate })))));
};
export default OfferCover;

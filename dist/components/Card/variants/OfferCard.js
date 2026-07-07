import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import CardLayoutTemplate from './CardLayoutTemplate';
import OfferDateValid from '../../OfferDateValid';
import { WrapLink } from '../../Link';
import styles from '../Card.module.css';
const OfferCard = ({ listing, startDate, endDate, favoritesKey = 'offer', heading = 2, className = '', ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['card-offer', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    const hasDetailList = !!listing || !!startDate || !!endDate;
    return (React.createElement(CardLayoutTemplate, { ref: ref, heading: heading, favoritesKey: favoritesKey, ...otherProps, className: classes }, hasDetailList && (React.createElement(React.Fragment, null,
        !!listing && (React.createElement(WrapLink, { className: styles['listing-title-wrapper'], link: listing.url
                ? { url: listing.url }
                : undefined },
            React.createElement(Text, { className: styles['listing-title'], variant: 'textXs', weight: 'medium' }, listing.title))),
        (!!startDate || !!endDate) && (React.createElement(Text, { className: styles['offer-valid-dates'], variant: 'textXs', weight: 'medium' },
            React.createElement(OfferDateValid, { startDate: startDate, endDate: endDate })))))));
};
export default OfferCard;

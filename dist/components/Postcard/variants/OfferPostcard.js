import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import PostcardLayout from '../layout/PostcardLayout';
import { Text } from '../../Text';
import { WrapLink } from '../../Link';
import OfferDateValid from '../../OfferDateValid';
import styles from './OfferPostcard.module.css';
const OfferPostcard = ({ heading = 2, className = '', favoritesKey = 'offer', listing, startDate, endDate, ref, ...otherProps }) => {
    const classes = getClasses({
        classes: [
            'offer',
            'postcard-offer',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    return (React.createElement(PostcardLayout, { ref: ref, className: classes, heading: heading, favoritesKey: favoritesKey, ...otherProps },
        React.createElement("div", { className: styles['text-content'] },
            listing && (React.createElement(WrapLink, { className: styles['listing-wrapper'], link: listing.url
                    ? { url: listing.url }
                    : undefined },
                React.createElement(Text, { className: styles.listing, variant: 'textSm', weight: 'medium' }, listing.title))),
            (startDate || endDate) && (React.createElement(Text, { className: styles['valid-dates'], variant: 'textSm', weight: 'medium' },
                React.createElement(OfferDateValid, { startDate: startDate, endDate: endDate }))))));
};
export default OfferPostcard;

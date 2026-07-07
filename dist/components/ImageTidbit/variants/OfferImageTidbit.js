import React from 'react';
import ImageTidbitLayoutTemplate from './ImageTidbitLayoutTemplate';
import { getClasses } from '../../../lib/componentLib';
import OfferDateValid from '../../OfferDateValid/OfferDateValid';
import { WrapLink } from '../../Link';
import { Text } from '../../Text';
import styles from '../ImageTidbit.module.css';
const OfferImageTidbit = ({ heading = 2, className = '', favoritesKey = 'offer', listing, startDate, endDate, ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['offer', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(ImageTidbitLayoutTemplate, { className: classes, heading: heading, ref: ref, favoritesKey: favoritesKey, ...otherProps },
        listing && (React.createElement(WrapLink, { className: `${styles['meta-text']} ${styles['listing-venue']}`, link: listing.url
                ? {
                    url: listing.url,
                    target: '_blank',
                }
                : undefined },
            React.createElement(Text, { className: `${styles['meta-text']} ${styles.venue}`, variant: 'textSm', weight: 'medium' }, listing.title))),
        (startDate || endDate) && (React.createElement("div", { className: `${styles['meta-text']} ${styles['valid-dates']}` },
            React.createElement(OfferDateValid, { startDate: startDate, endDate: endDate })))));
};
export default OfferImageTidbit;

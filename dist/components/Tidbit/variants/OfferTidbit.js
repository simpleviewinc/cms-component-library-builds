import React from 'react';
import TidbitLayoutTemplate from './TidbitLayoutTemplate';
import { getClasses } from '../../../lib/componentLib';
import OfferDateValid from '../../OfferDateValid/OfferDateValid';
import { WrapLink } from '../../Link';
import styles from '../Tidbit.module.css';
const OfferTidbit = ({ heading = 2, className = '', listing, startDate, endDate, ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['offer', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(TidbitLayoutTemplate, { className: classes, heading: heading, metaTextTitle: listing &&
            (listing.url ? (React.createElement(WrapLink, { link: { url: listing.url }, className: styles.listing }, listing.title)) : (listing.title)), metaTextBody: (startDate || endDate) && (React.createElement(OfferDateValid, { startDate: startDate, endDate: endDate })), ref: ref, ...otherProps }));
};
export default OfferTidbit;

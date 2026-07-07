import React, { useMemo } from 'react';
import ErrorBoundary from '../../ErrorBoundary';
import { getClasses } from '../../../lib/componentLib';
import LEODetailLayout from '../layout/LEODetailLayout/LEODetailLayout';
import { accordionTabFactory } from '../layout/buildAccordionTabs';
import SidebarListingContactDetails from '../layout/SidebarListingContactDetails';
import UrlButton from '../layout/UrlButton';
import HeaderText from '../layout/HeaderText';
import styles from './OfferDetail.module.css';
const OfferDetail = ({ venue, dateRange, address, phone, phoneTollFree, email, websiteUrl, description, longitude, latitude, sidebarChildren, headerChildren, accordionTabs, className = '', ...otherProps }) => {
    const classes = getClasses({
        classes: ['leo-detail-offer', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    const hasContactInfo = address || phone || phoneTollFree || email;
    const headerChildrenEls = (React.createElement("div", { className: styles['header-content-wrapper'] },
        React.createElement(HeaderText, { text: [
                venue && {
                    text: venue.title,
                    url: venue.url,
                },
                dateRange && `Valid: ${dateRange}`,
            ] }),
        hasContactInfo && (React.createElement("div", { className: `${styles['show-on-mobile']} ${styles['header-contact']}` },
            React.createElement(SidebarListingContactDetails, { address: address, phone: phone, phoneTollFree: phoneTollFree, email: email }))),
        websiteUrl && (React.createElement(UrlButton, { url: websiteUrl, startIcon: null, text: 'Offer Link' }))));
    const sidebarChildrenEls = (React.createElement("div", { className: styles['sidebar-wrapper'] },
        hasContactInfo && (React.createElement("div", { className: styles['hide-on-mobile'] },
            React.createElement(SidebarListingContactDetails, { address: address, phone: phone, phoneTollFree: phoneTollFree, email: email }))),
        websiteUrl && (React.createElement(UrlButton, { className: 'hide-on-mobile', url: websiteUrl, startIcon: null, useEndIcon: true, variant: 'link', text: 'Offer Link' }))));
    const accordionTabEls = useMemo(() => [
        ...accordionTabFactory.overview({ description }),
        ...accordionTabFactory.map({ longitude, latitude }),
    ], [description, longitude, latitude]);
    return (React.createElement(ErrorBoundary, { name: 'Offer Detail' },
        React.createElement(LEODetailLayout, { className: classes, headerChildren: headerChildren || headerChildrenEls, sidebarChildren: sidebarChildren || sidebarChildrenEls, accordionTabs: accordionTabs || accordionTabEls, defaultOpenAccordionTab: 'overview', favoritesKey: 'offer', ...otherProps })));
};
export default OfferDetail;

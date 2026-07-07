import React, { useMemo } from 'react';
import ErrorBoundary from '../../ErrorBoundary';
import { getClasses } from '../../../lib/componentLib';
import LEODetailLayout from '../layout/LEODetailLayout/LEODetailLayout';
import { accordionTabFactory } from '../layout/buildAccordionTabs';
import SidebarListingContactDetails from '../layout/SidebarListingContactDetails';
import TripAdvisorReviews from '../layout/TripAdvisorReviews';
import PriceScale from '../../PriceScale';
import HoursOpen from '../layout/HoursOpen';
import Socials from '../layout/Socials';
import UrlButton from '../layout/UrlButton';
import HeaderText from '../layout/HeaderText';
import styles from './RestaurantDetail.module.css';
const RestaurantDetail = ({ description, address, phone, phoneTollFree, email, region, category, websiteUrl, priceRating, hoursOfOperation, tripAdvisor, social, longitude, latitude, amenities, similar, sidebarChildren, headerChildren, accordionTabs, className = '', ...otherProps }) => {
    const classes = getClasses({
        classes: [
            'leo-detail-restaurant',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    const hasContactInfo = address || phone || phoneTollFree || email;
    const headerChildrenEls = (React.createElement("div", { className: styles['header-content-wrapper'] },
        React.createElement(HeaderText, { text: [region === null || region === void 0 ? void 0 : region.title, category === null || category === void 0 ? void 0 : category.title] }),
        websiteUrl && React.createElement(UrlButton, { url: websiteUrl })));
    const sidebarChildrenEls = (React.createElement("div", { className: styles['sidebar-wrapper'] },
        React.createElement("div", { className: styles['contact-wrapper'] },
            priceRating && (React.createElement("div", { className: styles['price-wrapper'] },
                React.createElement("span", { className: styles['price-wrapper-label'] },
                    "Price:",
                    ' '),
                React.createElement(PriceScale, { level: priceRating }))),
            hasContactInfo && (React.createElement(SidebarListingContactDetails, { address: address, phone: phone, phoneTollFree: phoneTollFree, email: email }))),
        hoursOfOperation && (React.createElement(HoursOpen, { hoursOfOperation: hoursOfOperation })),
        tripAdvisor && React.createElement(TripAdvisorReviews, { ...tripAdvisor }),
        social && React.createElement(Socials, { socials: social }),
        websiteUrl && (React.createElement(UrlButton, { className: 'hide-on-mobile', url: websiteUrl, variant: 'link', useEndIcon: true }))));
    const accordionTabEls = useMemo(() => [
        ...accordionTabFactory.overview({ description }),
        ...accordionTabFactory.map({ longitude, latitude }),
        ...accordionTabFactory.amenities({ amenities }),
        ...accordionTabFactory.similar({ similar }),
    ], [description, longitude, latitude, amenities, similar]);
    return (React.createElement(ErrorBoundary, { name: 'Restaurant Detail' },
        React.createElement(LEODetailLayout, { className: classes, headerChildren: headerChildren || headerChildrenEls, sidebarChildren: sidebarChildren || sidebarChildrenEls, accordionTabs: accordionTabs || accordionTabEls, defaultOpenAccordionTab: 'overview', favoritesKey: 'restaurant', ...otherProps })));
};
export default RestaurantDetail;

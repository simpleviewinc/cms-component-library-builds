import React, { useMemo } from 'react';
import ErrorBoundary from '../../ErrorBoundary';
import { getClasses } from '../../../lib/componentLib';
import LEODetailLayout from '../layout/LEODetailLayout/LEODetailLayout';
import { accordionTabFactory } from '../layout/buildAccordionTabs';
import SidebarListingContactDetails from '../layout/SidebarListingContactDetails';
import TripAdvisorReviews from '../layout/TripAdvisorReviews';
import Socials from '../layout/Socials';
import UrlButton from '../layout/UrlButton';
import HeaderText from '../layout/HeaderText';
import styles from './LodgingDetail.module.css';
const LodgingDetail = ({ description, region, category, address, phone, phoneTollFree, email, websiteUrl, tripAdvisor, social, longitude, latitude, amenities, meetingFacilities, similar, sidebarChildren, headerChildren, accordionTabs, className = '', ...otherProps }) => {
    const classes = getClasses({
        classes: ['leo-detail-lodging', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    const headerChildrenEls = (React.createElement("div", { className: styles['header-content-wrapper'] },
        React.createElement(HeaderText, { text: [region === null || region === void 0 ? void 0 : region.title, category === null || category === void 0 ? void 0 : category.title] }),
        websiteUrl && React.createElement(UrlButton, { url: websiteUrl })));
    const hasContactInfo = address || phone || phoneTollFree || email;
    const sidebarChildrenEls = (React.createElement("div", { className: styles['sidebar-wrapper'] },
        hasContactInfo && (React.createElement("div", { className: styles['contact-wrapper'] },
            React.createElement(SidebarListingContactDetails, { address: address, phone: phone, phoneTollFree: phoneTollFree, email: email }))),
        tripAdvisor && React.createElement(TripAdvisorReviews, { ...tripAdvisor }),
        social && React.createElement(Socials, { socials: social }),
        websiteUrl && (React.createElement(UrlButton, { className: 'hide-on-mobile', url: websiteUrl, variant: 'link', useEndIcon: true }))));
    const accordionTabEls = useMemo(() => [
        ...accordionTabFactory.overview({ description }),
        ...accordionTabFactory.map({ longitude, latitude }),
        ...accordionTabFactory.amenities({ amenities }),
        ...accordionTabFactory.meetingFacilities({
            meetingFacilities,
        }),
        ...accordionTabFactory.similar({ similar }),
    ], [
        description,
        longitude,
        latitude,
        amenities,
        meetingFacilities,
        similar,
    ]);
    return (React.createElement(ErrorBoundary, { name: 'Lodging Detail' },
        React.createElement(LEODetailLayout, { className: classes, headerChildren: headerChildren || headerChildrenEls, sidebarChildren: sidebarChildren || sidebarChildrenEls, accordionTabs: accordionTabs || accordionTabEls, defaultOpenAccordionTab: 'overview', favoritesKey: 'lodging', ...otherProps })));
};
export default LodgingDetail;

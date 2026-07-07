import React, { useMemo } from 'react';
import { faClock } from '@fortawesome/pro-regular-svg-icons';
import ErrorBoundary from '../../ErrorBoundary';
import { getClasses } from '../../../lib/componentLib';
import LEODetailLayout from '../layout/LEODetailLayout/LEODetailLayout';
import { accordionTabFactory } from '../layout/buildAccordionTabs';
import SidebarListingContactDetails from '../layout/SidebarListingContactDetails';
import TripAdvisorReviews from '../layout/TripAdvisorReviews';
import HoursOpen from '../layout/HoursOpen';
import Socials from '../layout/Socials';
import UrlButton from '../layout/UrlButton';
import HeaderText from '../layout/HeaderText';
import SidebarDetail from '../layout/SidebarDetail';
import styles from './TourDetail.module.css';
const TourDetail = ({ description, address, phone, phoneTollFree, email, region, category, websiteUrl, duration, hoursOfOperation, tripAdvisor, social, longitude, latitude, sidebarChildren, headerChildren, accordionTabs, className = '', ...otherProps }) => {
    const classes = getClasses({
        classes: ['leo-detail-tour', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    const hasContactInfo = address || phone || phoneTollFree || email;
    const headerChildrenEls = (React.createElement("div", { className: styles['header-content-wrapper'] },
        React.createElement(HeaderText, { text: [category === null || category === void 0 ? void 0 : category.title, region === null || region === void 0 ? void 0 : region.title] }),
        websiteUrl && React.createElement(UrlButton, { url: websiteUrl })));
    const sidebarChildrenEls = (React.createElement("div", { className: styles['sidebar-wrapper'] },
        React.createElement("div", { className: styles['contact-wrapper'] },
            duration && (React.createElement(SidebarDetail, { className: styles.duration, icon: {
                    def: faClock,
                    className: `${styles.icon}`,
                    iconSize: 'md',
                }, textProps: {
                    variant: 'textSm',
                    weight: 'medium',
                } }, duration)),
            hasContactInfo && (React.createElement(SidebarListingContactDetails, { address: address, phone: phone, phoneTollFree: phoneTollFree, email: email }))),
        hoursOfOperation && (React.createElement(HoursOpen, { hoursOfOperation: hoursOfOperation })),
        tripAdvisor && React.createElement(TripAdvisorReviews, { ...tripAdvisor }),
        social && React.createElement(Socials, { socials: social }),
        websiteUrl && (React.createElement(UrlButton, { className: 'hide-on-mobile', url: websiteUrl, variant: 'link', useEndIcon: true }))));
    const accordionTabEls = useMemo(() => [
        ...accordionTabFactory.overview({ description }),
        ...accordionTabFactory.map({ longitude, latitude }),
    ], [description, longitude, latitude]);
    return (React.createElement(ErrorBoundary, { name: 'Tour Detail' },
        React.createElement(LEODetailLayout, { className: classes, headerChildren: headerChildren || headerChildrenEls, sidebarChildren: sidebarChildren || sidebarChildrenEls, accordionTabs: accordionTabs || accordionTabEls, defaultOpenAccordionTab: 'overview', favoritesKey: 'tour', ...otherProps })));
};
export default TourDetail;

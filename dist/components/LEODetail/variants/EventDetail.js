import React, { useMemo } from 'react';
import { faClock } from '@fortawesome/pro-regular-svg-icons';
import ErrorBoundary from '../../ErrorBoundary';
import { getClasses } from '../../../lib/componentLib';
import LEODetailLayout from '../layout/LEODetailLayout/LEODetailLayout';
import { accordionTabFactory } from '../layout/buildAccordionTabs';
import SidebarListingContactDetails from '../layout/SidebarListingContactDetails';
import Socials from '../layout/Socials';
import UrlButton from '../layout/UrlButton';
import HeaderText from '../layout/HeaderText';
import SidebarDetail from '../layout/SidebarDetail';
import SidebarTextDetail from '../layout/SidebarTextDetail';
import styles from './EventDetail.module.css';
import detailStyles from '../LEODetail.module.css';
const EventDetail = ({ venue, dateRange, address, phone, phoneTollFree, email, websiteUrl, description, longitude, latitude, presentedBy, recurrence, time, social, price, sidebarChildren, headerChildren, accordionTabs, className = '', ...otherProps }) => {
    const classes = getClasses({
        classes: ['leo-detail-event', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    const headerChildrenEls = (React.createElement("div", { className: styles['header-content-wrapper'] },
        React.createElement(HeaderText, { text: [
                venue && {
                    text: venue.title,
                    url: venue.url,
                },
                dateRange,
            ] }),
        websiteUrl && React.createElement(UrlButton, { url: websiteUrl })));
    const sidebarChildrenEls = (React.createElement("div", { className: styles['sidebar-wrapper'] },
        React.createElement("div", { className: styles['event-detail-wrapper'] },
            React.createElement("div", { className: styles['event-text-detail-wrapper'] },
                React.createElement(SidebarTextDetail, { header: 'Presented By: ', body: presentedBy, bodyUrl: websiteUrl, headerTextProps: {
                        variant: 'textSm',
                        weight: 'bold',
                    }, bodyTextProps: {
                        variant: 'textSm',
                        weight: 'medium',
                    } }),
                React.createElement(SidebarTextDetail, { header: 'Price: ', body: price, headerTextProps: {
                        variant: 'textSm',
                        weight: 'bold',
                    }, bodyTextProps: {
                        variant: 'textSm',
                        weight: 'medium',
                    } }),
                React.createElement(SidebarTextDetail, { header: 'Recurrence: ', body: recurrence, headerTextProps: {
                        variant: 'textSm',
                        weight: 'bold',
                    }, bodyTextProps: {
                        variant: 'textSm',
                        weight: 'medium',
                    } })),
            React.createElement("div", { className: detailStyles['contact-wrapper'] },
                time && (React.createElement(SidebarDetail, { icon: {
                        def: faClock,
                        className: `${styles.icon}`,
                        iconSize: 'md',
                    }, textProps: {
                        variant: 'textSm',
                        weight: 'medium',
                    } }, time)),
                React.createElement(SidebarListingContactDetails, { address: address, phone: phone, phoneTollFree: phoneTollFree, email: email }))),
        social && React.createElement(Socials, { socials: social }),
        websiteUrl && (React.createElement(UrlButton, { className: 'hide-on-mobile', url: websiteUrl, variant: 'link', useEndIcon: true }))));
    const accordionTabEls = useMemo(() => [
        ...accordionTabFactory.overview({ description }),
        ...accordionTabFactory.map({ longitude, latitude }),
    ], [description, longitude, latitude]);
    return (React.createElement(ErrorBoundary, { name: 'Event Detail' },
        React.createElement(LEODetailLayout, { className: classes, headerChildren: headerChildren || headerChildrenEls, sidebarChildren: sidebarChildren || sidebarChildrenEls, accordionTabs: accordionTabs || accordionTabEls, defaultOpenAccordionTab: 'overview', favoritesKey: 'event', ...otherProps })));
};
export default EventDetail;

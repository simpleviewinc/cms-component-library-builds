import React from 'react';
import { faEnvelope, faLocationDot, faPhone, } from '@fortawesome/pro-regular-svg-icons';
import ErrorBoundary from '../../ErrorBoundary';
import { getClasses } from '../../../lib/componentLib';
import SidebarDetail from './SidebarDetail';
import styles from '../LEODetail.module.css';
const SidebarListingContactDetails = ({ address, phone, phoneTollFree, email, className = '', ref, ...otherProps }) => {
    const classes = getClasses({
        classes: [
            'sidebar-listing-contact-details',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    return (React.createElement(ErrorBoundary, { name: 'Sidebar Listing Contact Details' },
        React.createElement("address", { ref: ref, className: classes, ...otherProps },
            address && (React.createElement(SidebarDetail, { className: `${styles['contact-info']} ${styles.address}`, textProps: {
                    variant: 'textSm',
                    weight: 'medium',
                }, icon: {
                    def: faLocationDot,
                    className: `${styles['contact-icon']}`,
                    iconSize: 'md',
                } },
                React.createElement("a", { className: styles['contact-link'], href: `//maps.google.com/maps/?daddr=${address}` }, address))),
            phone && (React.createElement(SidebarDetail, { className: `${styles['contact-info']} ${styles.phone}`, textProps: {
                    variant: 'textSm',
                    weight: 'medium',
                }, icon: {
                    def: faPhone,
                    className: `${styles['contact-icon']}`,
                    iconSize: 'md',
                } },
                React.createElement("span", { className: styles['phone-numbers'] },
                    React.createElement("a", { className: styles['contact-link'], href: `tel:${phone}` }, phone),
                    phoneTollFree && (React.createElement("span", null,
                        React.createElement("span", { className: styles.tollfree },
                            "Toll Free:",
                            ' '),
                        React.createElement("a", { className: styles['contact-link'], href: `tel:${phoneTollFree}` }, phoneTollFree)))))),
            email && (React.createElement(SidebarDetail, { className: `${styles['contact-info']} ${styles.email}`, textProps: {
                    variant: 'textSm',
                    weight: 'medium',
                }, icon: {
                    def: faEnvelope,
                    className: `${styles['contact-icon']}`,
                    iconSize: 'md',
                } },
                React.createElement("a", { className: styles['contact-link'], href: `mailto:${email}` }, email))))));
};
export default SidebarListingContactDetails;

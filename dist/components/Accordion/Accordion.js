import React from 'react';
import { faChevronRight } from '@fortawesome/pro-solid-svg-icons';
import { getClasses } from '../../lib/componentLib';
import CollectionHeader from '../CollectionHeader/CollectionHeader';
import { AccordionContextProvider } from './AccordionContext';
import ErrorBoundary from '../ErrorBoundary';
import styles from './Accordion.module.css';
/**
 * The Accordion component is a wrapper for AccordionTab components. The only permitted children are AccordionTabs.
 */
const Accordion = ({ children, defaultOpen = 'none', heading = 2, headingTitle, headingLink, headingLinkEndIcon = {
    def: faChevronRight,
    iconSize: 'sm',
}, headingButtonText = 'View All', fullwidth, className = '', ref, ...otherProps }) => {
    const classes = getClasses({
        classes: [
            'accordion',
            fullwidth ? 'full-width' : 'contained-width',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    return (React.createElement(ErrorBoundary, { name: 'Accordion' },
        React.createElement("div", { className: classes, ref: ref, ...otherProps },
            React.createElement(AccordionContextProvider, { defaultOpen: defaultOpen },
                React.createElement(CollectionHeader, { title: headingTitle, heading: heading, link: headingLink, linkEndIcon: headingLinkEndIcon, buttonName: headingButtonText }),
                children))));
};
export default Accordion;

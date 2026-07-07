import React from 'react';
import ErrorBoundary from '../../ErrorBoundary';
import { getClasses } from '../../../lib/componentLib';
import { Accordion, AccordionTab } from '../../Accordion';
import styles from '../TrailDetail.module.css';
const TrailAccordion = ({ description, accordionTabs, defaultOpenAccordionTab, className = '', ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['trail-accordion', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    let accordionTabEls = [];
    if (accordionTabs) {
        accordionTabEls = accordionTabs;
    }
    else if (description) {
        accordionTabEls.push({
            id: 'overview',
            label: 'Overview',
            children: (React.createElement("span", { "data-inner-html": true, 
                // eslint-disable-next-line react/no-danger
                dangerouslySetInnerHTML: {
                    __html: description,
                } })),
        });
    }
    return (React.createElement(ErrorBoundary, { name: 'Trail Accordion' },
        React.createElement("div", { ref: ref, className: classes, ...otherProps }, accordionTabEls && (React.createElement(Accordion, { fullwidth: true, className: styles.accordion, defaultOpen: defaultOpenAccordionTab }, accordionTabEls === null || accordionTabEls === void 0 ? void 0 : accordionTabEls.map((tab) => (React.createElement(AccordionTab, { key: tab.id, id: tab.id, label: tab.label, heading: tab.heading || 2, openIcon: tab.openIcon, closedIcon: tab.closedIcon, disabled: tab.disabled, className: tab.className }, tab.children))))))));
};
export default TrailAccordion;

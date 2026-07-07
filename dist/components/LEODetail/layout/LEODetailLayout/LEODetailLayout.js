import React from 'react';
import ErrorBoundary from '../../../ErrorBoundary';
import { getClasses } from '../../../../lib/componentLib';
import LEOSidebarLayout from '../LEOSidebarLayout/LEOSidebarLayout';
import LEOHeaderLayout from '../LEOHeaderLayout/LEOHeaderLayout';
import { Accordion, AccordionTab } from '../../../Accordion';
import styles from './LEODetailLayout.module.css';
/**
 * To be used in the LEO Detail component. This is the layout for the Detail content of a LEO detail page.
 *
 *  The following are some of the CSS variables can be utilized for easy conditional rendering to override default styles:
 * - `--leo-detail-content-display-override` overrides the display type of the LEO Detail.
 * - `--leo-detail-content-max-width-override` overrides the max-width of the LEO Detail.
 * - `--leo-detail-content-padding-inline-override` overrides the inline padding of the LEO Detail content.
 * - `--leo-detail-content-padding-block-override` overrides the block padding of the LEO Detail content.
 * - `--leo-detail-content-gap-override` overrides the content gap.
 *
 *
 * - `--leo-detail-accordion-tab-background-color-override` overrides the background color of the Accordion tab in the LEO Detail
 * - `--leo-detail-accordion-tab-background-color-active-override` overrides the active background color of the Accordion tab in the LEO Detail
 * - `--leo-detail-accordion-tab-background-color-hover-override` overrides the hover state of the background color of the Accordion tab in the LEO Detail
 * - `--leo-detail-accordion-tab-border-bottom-override` overrides the border bottom of the Accordion tab in the LEO Detail
 * - `--leo-detail-accordion-tab-border-radius-override` overrides the border radius of the Accordion tab in the LEO Detail
 * - `--leo-detail-accordion-tab-content-padding-override` overrides the content padding of the Accordion in the LEO Detail
 * - `--leo-detail-accordion-tab-padding-override` overrides the tab padding of the Accordion in the LEO Detail
 */
const LEODetailLayout = ({ title, id, asset, media, aspectRatio = 390 / 260, favoritesKey, shareButtonProps, headerChildren, sidebarChildren, accordionTabs, defaultOpenAccordionTab = 'none', className = '', ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['leo-detail-layout', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(ErrorBoundary, { name: 'LEO Detail Layout' },
        React.createElement("div", { ref: ref, className: classes, ...otherProps },
            React.createElement(LEOHeaderLayout, { media: media, id: id, favoritesKey: favoritesKey, asset: asset, aspectRatio: aspectRatio, title: title, shareButtonProps: shareButtonProps }, headerChildren),
            React.createElement("div", { className: styles['content-wrapper'] },
                React.createElement(LEOSidebarLayout, null, sidebarChildren),
                accordionTabs && (React.createElement("div", { className: styles['accordion-wrapper'] },
                    React.createElement(Accordion, { fullwidth: true, className: styles.accordion, defaultOpen: defaultOpenAccordionTab }, accordionTabs === null || accordionTabs === void 0 ? void 0 : accordionTabs.map((tab) => (React.createElement(AccordionTab, { key: tab.id, id: tab.id, label: tab.label, heading: tab.heading || 2, openIcon: tab.openIcon, closedIcon: tab.closedIcon, disabled: tab.disabled, className: tab.className }, tab.children))))))))));
};
export default LEODetailLayout;

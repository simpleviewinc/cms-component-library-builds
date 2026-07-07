import React from 'react';
import { ImageType, SVComponentWithChildrenAndRef } from '../../../../types/shared';
import type { LEOSidebarLayoutProps } from '../LEOSidebarLayout/LEOSidebarLayout';
import type { LEOHeaderLayoutProps } from '../LEOHeaderLayout/LEOHeaderLayout';
import type { AccordionProps, AccordionTabProps } from '../../../Accordion';
export type LEODetailLayoutProps = {
    /**
     * The media to use for the lightbox slider. If no asset is provided,
     * the main image will be the first item in this array.
     */
    media?: ImageType[];
    /**
     * Sets the Header children.
     */
    headerChildren?: LEOHeaderLayoutProps['children'];
    /**
     * Sets the Sidebar children.
     */
    sidebarChildren?: LEOSidebarLayoutProps['children'];
    /**
     * Sets the Accordion Tabs.
     */
    accordionTabs?: (AccordionTabProps & {
        children?: React.ReactNode;
    })[];
    /**
     * Sets the default open tab, if any, for the Accordion.
     */
    defaultOpenAccordionTab?: AccordionProps['defaultOpen'];
} & SVComponentWithChildrenAndRef & Omit<LEOSidebarLayoutProps, 'children'> & LEOHeaderLayoutProps & React.HtmlHTMLAttributes<HTMLDivElement>;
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
declare const LEODetailLayout: ({ title, id, asset, media, aspectRatio, favoritesKey, shareButtonProps, headerChildren, sidebarChildren, accordionTabs, defaultOpenAccordionTab, className, ref, ...otherProps }: LEODetailLayoutProps) => React.JSX.Element;
export default LEODetailLayout;

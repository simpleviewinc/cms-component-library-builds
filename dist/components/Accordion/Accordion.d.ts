import React from 'react';
import { SVComponentWithRef, HeadingType } from '../../types/shared';
import { IconProps } from '../Icon';
import { LinkProps } from '../Link';
import type { AccordionTabProps } from './Tab/AccordionTab';
export type AccordionProps = {
    /**
     * Defines the child nodes. Should be AccordionTabs only.
     */
    children: React.ReactElement<AccordionTabProps>[] | React.ReactElement<AccordionTabProps>;
    /**
     * Defaults to `'none'`. Sets the default state of the child accordion tabs. Pass in the id of an accordion tab to set a specific tab's default state to open.
     */
    defaultOpen?: 'none' | 'all' | string | string[];
    /**
     * The heading tag level for the heading title
     */
    heading?: HeadingType;
    /**
     * The title for the heading area
     */
    headingTitle?: string;
    /**
     * The view all button name for the heding area
     */
    headingButtonText?: string;
    /**
     * The link props for the view all button
     */
    headingLink?: LinkProps;
    /**
     * The end icon for the view all button
     */
    headingLinkEndIcon?: IconProps;
    /**
     * Remove the default max width and inline padding
     */
    fullwidth?: boolean;
} & SVComponentWithRef;
/**
 * The Accordion component is a wrapper for AccordionTab components. The only permitted children are AccordionTabs.
 */
declare const Accordion: ({ children, defaultOpen, heading, headingTitle, headingLink, headingLinkEndIcon, headingButtonText, fullwidth, className, ref, ...otherProps }: AccordionProps) => React.JSX.Element;
export default Accordion;

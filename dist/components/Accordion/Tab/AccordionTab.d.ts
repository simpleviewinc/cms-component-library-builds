import React from 'react';
import { SVComponentWithChildrenAndRef, HeadingType } from '../../../types/shared';
import { IconProps } from '../../Icon';
export type AccordionTabProps = {
    /**
     * A page-wide unique identifier. This is required for accessibility purposes.
     */
    id: string;
    /**
     * The text that appears in the accordion tab button.
     */
    label: string;
    /**
     * Defaults to `3`. Defines the heading level of the accordion tab title.
     */
    heading?: HeadingType;
    /**
     * The Font Awesome icon definition to use when the tab is closed.
     */
    closedIcon?: IconProps['def'];
    /**
     * The Font Awesome icon definition to use when the tab is open.
     */
    openIcon?: IconProps['def'];
    /**
     * Disable the interactivity of the tab.
     */
    disabled?: boolean;
} & SVComponentWithChildrenAndRef;
/**
 * The AccordionTab component is a child of the Accordion component. Each AccordionTab is a distinct element with its own open state, heading, and content.
 */
declare const AccordionTab: ({ id, label, children, heading, openIcon, closedIcon, className, disabled, style, ref: refEl, ...otherProps }: AccordionTabProps) => React.JSX.Element;
export default AccordionTab;

import React from 'react';
import type { AccordionProps, AccordionTabProps } from '../../Accordion';
import { SVComponentWithRef } from '../../../types/shared';
export type TrailAccordionProps = {
    /**
     * Sets the Accordion Tabs.
     */
    description?: string;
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
} & SVComponentWithRef;
declare const TrailAccordion: ({ description, accordionTabs, defaultOpenAccordionTab, className, ref, ...otherProps }: TrailAccordionProps) => React.JSX.Element;
export default TrailAccordion;

import React from 'react';
import type { AccordionProps } from './Accordion';
export type AccordionContextType = {
    defaultOpen: AccordionProps['defaultOpen'];
};
declare const AccordionContext: React.Context<AccordionContextType>;
export declare const AccordionContextProvider: ({ children, defaultOpen, }: AccordionContextType & React.PropsWithChildren) => React.JSX.Element;
export default AccordionContext;

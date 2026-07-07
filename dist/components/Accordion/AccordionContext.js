import React, { createContext, useMemo } from 'react';
import ErrorBoundary from '../ErrorBoundary';
const AccordionContext = createContext({
    defaultOpen: 'none',
});
export const AccordionContextProvider = ({ children, defaultOpen = 'none', }) => {
    const defaultContext = useMemo(() => {
        return {
            defaultOpen,
        };
    }, [defaultOpen]);
    return (React.createElement(ErrorBoundary, { name: 'Accordion Context' },
        React.createElement(AccordionContext.Provider, { value: defaultContext }, children)));
};
export default AccordionContext;

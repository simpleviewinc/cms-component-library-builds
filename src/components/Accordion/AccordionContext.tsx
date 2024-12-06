import React, {
	createContext,
	useMemo,
} from 'react';
import type { AccordionProps } from './Accordion';
import ErrorBoundary from '../ErrorBoundary';

export type AccordionContextType = {
	defaultOpen: AccordionProps['defaultOpen'];
};

const AccordionContext = createContext<AccordionContextType>({
	defaultOpen: 'none',
});

export const AccordionContextProvider = ({
	children,
	defaultOpen = 'none',
}: AccordionContextType & React.PropsWithChildren) => {
	const defaultContext = useMemo(() => {
		return {
			defaultOpen,
		};
	}, [defaultOpen]);

	return (
		<ErrorBoundary name='Accordion Context'>
			<AccordionContext.Provider value={defaultContext}>
				{children}
			</AccordionContext.Provider>
		</ErrorBoundary>
	);
};

export default AccordionContext;
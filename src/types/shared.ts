import React from 'react';

export type SVComponent = {
	/**
	 * Additional class names to add to the HTML elements `class` attribute.
	 */
	className?: string;
	/**
	 * Additional styles to add to the HTML elements `style` attribute.
	 */
	style?: React.CSSProperties;
};

export type SVComponentWithChildren = SVComponent & {
	/**
	 * The React children to render inside the component.
	 */
	children?: React.ReactNode;
};

export type HeadingType = 1 | 2 | 3 | 4 | 5 | 6;

import React from 'react';

export type SVComponent = {
	className?: string;
	style?: React.CSSProperties;
};

export type SVComponentWithChildren = SVComponent & {
	children?: React.ReactNode;
};

export type HeadingType = 1 | 2 | 3 | 4 | 5 | 6;

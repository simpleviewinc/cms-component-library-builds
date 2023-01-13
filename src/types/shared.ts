import React from 'react';

export type SVComponent = {
	className?: string;
	style?: React.CSSProperties;
};

export type SVComponentWithChildren = SVComponent & {
	children?: React.ReactNode;
};

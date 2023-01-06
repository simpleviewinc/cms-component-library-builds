import React from 'react';

export type SVComponent = {
	className?: string;
	style?: React.CSSProperties;
};

export type SVComponentWithChildren = SVComponent & {
	children?: React.ReactNode;
};

export type RequireAtLeastOne<T, Keys extends keyof T = keyof T> = Pick<
	T,
	Exclude<keyof T, Keys>
> &
	{
		[K in Keys]-?: Required<Pick<T, K>> &
			Partial<Pick<T, Exclude<Keys, K>>>;
	}[Keys];

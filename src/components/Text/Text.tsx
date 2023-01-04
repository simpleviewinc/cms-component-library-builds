import React, { forwardRef } from 'react';
import { SVComponentWithChildren } from '../types/shared';

import { getClasses } from '../utils/componentLib';
import styles from './Text.module.css';

export enum TextStyleVariants {
	heading1 = 'text-heading1',
	heading2 = 'text-heading2',
	heading3 = 'text-heading3',
	heading4 = 'text-heading4',
	heading5 = 'text-heading5',
	heading6 = 'text-heading6',
	body1 = 'text-body1',
	body2 = 'text-body2',
}

// export interface TextProps extends React.HTMLAttributes<HTMLElement> {
// 	as?: React.ElementType;
// 	variant?: keyof typeof TextStyleVariants;
// 	children?: React.ReactNode;
// }

export type TextProps = {
	as?: React.ElementType;
	variant?: keyof typeof TextStyleVariants;
	children?: React.ReactNode;
} & SVComponentWithChildren &
	React.HTMLAttributes<HTMLElement>;

const Text = forwardRef<HTMLElement, TextProps>(function Text(
	{
		as: Component = 'p',
		variant = 'body1',
		children,
		className = '',
		...extraProps
	},
	ref,
) {
	const variantClass = TextStyleVariants[variant];
	const classes = getClasses({
		classes: ['text', variantClass, ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
		<Component
			ref={ref}
			className={classes}
			{...extraProps}
		>
			{children}
		</Component>
	);
});

export default Text;

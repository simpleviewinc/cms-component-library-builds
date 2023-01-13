import React, { forwardRef } from 'react';
import { SVComponentWithChildren } from '../../types/shared';

import { getClasses } from '../../lib/componentLib';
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

export type TextProps = {
	/**
	 * Sets the html tag to be used for the root.
	 */
	as?: React.ElementType;
	/**
	 * Sets the visual size of the text.
	 */
	variant?: keyof typeof TextStyleVariants;
} & SVComponentWithChildren &
	React.HTMLAttributes<HTMLElement>;

/**
 * The text component is used to render text
 * and paragraphs
 */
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

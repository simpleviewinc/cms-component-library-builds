import React, { forwardRef } from 'react';
import { SVComponentWithChildren } from '../../types/shared';

import { getClasses } from '../../lib/componentLib';
import TextStyleVariants from './TextStyleVariants';
import styles from './Text.module.css';
import ErrorBoundary from '../ErrorBoundary';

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
		<ErrorBoundary name='Text'>
			<Component
				ref={ref}
				className={classes}
				{...extraProps}
			>
				{children}
			</Component>
		</ErrorBoundary>
	);
});

export default Text;

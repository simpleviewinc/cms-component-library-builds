import React from 'react';
import { SVComponentWithChildrenAndRef } from '../../types/shared';

import { getClasses } from '../../lib/componentLib';
import TextStyleVariants, {
	TextWeightVariants,
} from './TextStyleVariants';
import ErrorBoundary from '../ErrorBoundary';
import styles from './Text.module.css';

export type TextProps<C extends React.ElementType = 'p'> = {
	/**
	 * Sets the html tag to be used for the root.
	 */
	as?: C;
	/**
	 * Sets the visual size of the text.
	 */
	variant?: keyof typeof TextStyleVariants;
	/**
	 * Sets the visual size of the text.
	 */
	weight?: keyof typeof TextWeightVariants;
} & Omit<SVComponentWithChildrenAndRef<C>, 'as' | 'variant' | 'weight'>;

/**
 * The text component is used to render text
 * and paragraphs
 */
const Text = <C extends React.ElementType = 'p'>({
	as,
	variant = 'bodySm',
	weight = 'regular',
	children,
	className = '',
	...extraProps
}: TextProps<C>) => {
	const Component = as || 'p';
	const variantClass = variant
		? TextStyleVariants[variant]
		: TextStyleVariants.bodySm;
	const variantWeightClass = weight
		? TextWeightVariants[weight]
		: TextWeightVariants.regular;
	const classes = getClasses({
		classes: [
			'text',
			variantClass,
			variantWeightClass,
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	return (
		<ErrorBoundary name='Text'>
			<Component
				className={classes}
				{...(extraProps as React.ComponentPropsWithRef<C>)}
			>
				{children}
			</Component>
		</ErrorBoundary>
	);
};

export default Text;

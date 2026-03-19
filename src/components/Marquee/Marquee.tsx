import React from 'react';
import { SVComponentWithChildrenAndRef } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import ErrorBoundary from '../ErrorBoundary';
import styles from './Marquee.module.css';

enum MarqueeStyleVariants {
	variant1 = 'marquee-variant1',
	variant2 = 'marquee-variant2',
	variant3 = 'marquee-variant3',
	variant4 = 'marquee-variant4',
	variant5 = 'marquee-variant5',
	variant6 = 'marquee-variant6',
	variant7 = 'marquee-variant7',
	variant8 = 'marquee-variant8',
	billboard1 = 'billboard-variant1',
	billboard2 = 'billboard-variant2',
	billboard3 = 'billboard-variant3',
	billboard4 = 'billboard-variant4',
	billboard5 = 'billboard-variant5',
	mosaic1 = 'mosaic-variant1',
	mosaic2 = 'mosaic-variant2',
}

export type MarqueeProps<C extends React.ElementType = 'div'> = {
	/**
	 * Sets the html tag to be used for the root.
	 */
	as?: C;
	/**
	 * Sets the layout style.
	 */
	variant?: keyof typeof MarqueeStyleVariants;
} & Omit<SVComponentWithChildrenAndRef<C>, 'as' | 'variant'>;

/**
 * The Marquee component accepts any children and arranges them into a grid whose layout is determined by the `variant` prop.
 */
const Marquee = <C extends React.ElementType = 'div'>({
	as,
	variant = 'variant1',
	className = '',
	children,
	...otherProps
}: MarqueeProps<C>) => {
	const Component = as || 'div';
	const classes = getClasses({
		classes: [
			'marquee',
			`${variant}`,
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	return (
		<ErrorBoundary name='Marquee'>
			<Component
				className={classes}
				{...(otherProps as React.ComponentPropsWithRef<C>)}
			>
				{children}
			</Component>
		</ErrorBoundary>
	);
};

export default Marquee;

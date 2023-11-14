import React, { forwardRef } from 'react';
import { SVComponentWithChildren } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './Marquee.module.css';
import ErrorBoundary from '../ErrorBoundary';

enum MarqueeStyleVariants {
	variant1 = 'marquee-variant1',
	variant2 = 'marquee-variant2',
	variant3 = 'marquee-variant3',
	variant4 = 'marquee-variant4',
	variant5 = 'marquee-variant5',
	variant6 = 'marquee-variant6',
	variant7 = 'marquee-variant7',
	variant8 = 'marquee-variant8',
}

export type MarqueeProps = {
	/**
	 * Sets the html tag to be used for the root.
	 */
	as?: React.ElementType;
	/**
	 * Sets the layout style.
	 */
	variant?: keyof typeof MarqueeStyleVariants;
} & SVComponentWithChildren &
	React.HTMLAttributes<HTMLElement>;

const Marquee = forwardRef<HTMLElement, MarqueeProps>(function Marquee(
	{
		as: Component = 'div',
		variant = 'variant1',
		className = '',
		children,
		...otherProps
	},
	ref,
) {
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
				ref={ref}
				variant={variant}
				className={classes}
				{...otherProps}
			>
				{children}
			</Component>
		</ErrorBoundary>
	);
});

export default Marquee;

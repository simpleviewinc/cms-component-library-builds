import React, { forwardRef } from 'react';

import { SVComponentWithChildren } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './Grid.module.css';

export type AvailableGridBreakpoints = {
	xs?: number;
	sm?: number;
	md?: number;
	lg?: number;
	xl?: number;
};

export type GapArrayOrNumber = number | [GapValue, GapValue];

export type GapValue = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

export type GridProps = {
	/**
	 * Sets the html tag to be used for the root. Default is 'div'.
	 */
	as?: React.ElementType;
	/**
	 * Sets the number of columns for the grid. Using a number will
	 * only set lg and xl breakpoints, an object will individually override
	 * each breakpoint. Default columnn values are in Grid.module.css.
	 */
	cols?: AvailableGridBreakpoints | 'auto' | number;
	/**
	 * Sets the gap values for the grid. Use an array with two numbers for adjusting row
	 * and column gaps individually. Use a number to adjust both. GapValue uses existing
	 * --size-${number} CSS variables, reference for size values.
	 */
	gap?: GapArrayOrNumber | undefined;
} & SVComponentWithChildren &
	React.HTMLAttributes<HTMLElement>;
/**
 * The grid component is used to render items
 * in a grid structure.
 */
const Grid = forwardRef<HTMLElement, GridProps>(function Grid(
	{
		as: Component = 'div',
		cols,
		gap,
		className = '',
		children,
		...props
	},
	ref,
) {
	const classesOuter = getClasses({
		classes: ['grid-outer', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	const classesInner = getClasses({
		classes: [
			'grid-inner',
			cols === 'auto' ? 'auto' : '',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});
	function handleColsAndGap(
		obj: AvailableGridBreakpoints | 'auto' | undefined,
		gapParam: GapArrayOrNumber | undefined,
	): React.CSSProperties {
		const rtn: { [key: string]: number | string | undefined } = {};
		if (obj && typeof obj === 'object') {
			const keys = Object.keys(obj) as Array<
				keyof AvailableGridBreakpoints
			>;
			keys.forEach((key) => {
				rtn[`--${key}-cols`] = obj[key];
			});
		}
		if (Array.isArray(gapParam)) {
			rtn[
				'--gap'
			] = `var(--size-${gapParam[0]}) var(--size-${gapParam[1]})`;
		} else {
			rtn['--gap'] = `var(--size-${gapParam})`;
		}
		return rtn;
	}
	const colsIsNumber = typeof cols === 'number';
	const colStyles = colsIsNumber
		? handleColsAndGap({ lg: cols, xl: cols }, gap)
		: (handleColsAndGap(cols, gap) as React.CSSProperties);

	return (
		<Component
			ref={ref}
			className={classesOuter}
			style={colStyles}
			{...props}
		>
			<div className={classesInner}>{children}</div>
		</Component>
	);
});

export default Grid;

import React, { CSSProperties, forwardRef } from 'react';

import { SVComponentWithChildren } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './Grid.module.css';
import ErrorBoundary from '../ErrorBoundary';

export type AvailableGridBreakpoints = {
	xs?: number;
	sm?: number;
	md?: number;
	lg?: number;
	xl?: number;
};

export type ColumnsType =
	| AvailableGridBreakpoints
	| 'auto'
	| number
	| undefined;

export type GridProps = {
	/**
	 * Sets the html tag to be used for the root. Default is 'div'.
	 */
	as?: React.ElementType;
	/**
	 * Sets the number of columns for the grid. Using a number will
	 * only set lg and xl breakpoints, an object will individually override
	 * each breakpoint provided. Default columnn values are in Grid.module.css.
	 */
	cols?: ColumnsType;
	style?: CSSProperties;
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
		style = {},
		className = '',
		children,
		...props
	},
	ref,
) {
	const classes = getClasses({
		classes: [
			'grid',
			cols === 'auto' ? 'auto' : '',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});
	function handleCols(obj: ColumnsType): CSSProperties {
		const rtn: { [key: string]: number | string | undefined } = {};
		if (obj && typeof obj === 'object') {
			const keys = Object.keys(obj) as Array<
				keyof AvailableGridBreakpoints
			>;
			keys.forEach((key) => {
				rtn[`--${key}-cols`] = obj[key];
			});
		}
		return rtn;
	}
	const colsIsNumber = typeof cols === 'number';
	const colStyles = colsIsNumber
		? handleCols({ lg: cols, xl: cols })
		: (handleCols(cols) as CSSProperties);
	return (
		<ErrorBoundary name='Grid'>
			<Component
				ref={ref}
				className={classes}
				style={{ ...style, ...colStyles }}
				{...props}
			>
				<div className={styles.inner}>{children}</div>
			</Component>
		</ErrorBoundary>
	);
});

export default Grid;

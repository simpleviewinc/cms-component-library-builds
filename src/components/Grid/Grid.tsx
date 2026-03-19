import React, { CSSProperties } from 'react';

import { SVComponentWithChildrenAndRef } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import ErrorBoundary from '../ErrorBoundary';
import styles from './Grid.module.css';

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

export type GridProps<C extends React.ElementType = 'div'> = {
	/**
	 * Sets the html tag to be used for the root. Default is 'div'.
	 */
	as?: C;
	/**
	 * Sets the number of columns for the grid. Using a number will
	 * only set lg and xl breakpoints, an object will individually override
	 * each breakpoint provided. Default columnn values are in Grid.module.css.
	 */
	cols?: ColumnsType;
} & Omit<SVComponentWithChildrenAndRef<C>, 'as' | 'cols'>;
/**
 * The grid component is used to render items
 * in a grid structure.
 */
const Grid = <C extends React.ElementType = 'div'>({
	as,
	cols,
	style = {},
	className = '',
	children,
	...props
}: GridProps<C>) => {
	const Component = as || 'div';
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
				className={classes}
				style={{ ...style, ...colStyles }}
				{...props}
			>
				<div className={styles.inner}>{children}</div>
			</Component>
		</ErrorBoundary>
	);
};

export default Grid;

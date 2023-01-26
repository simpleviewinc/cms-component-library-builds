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

export type GapArrayOrNumber = [GapValue, GapValue] | number;

export type GapValue = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

export type GridProps = {
	as?: React.ElementType;
	cols: number | AvailableGridBreakpoints;
	gap?: GapArrayOrNumber | undefined;
} & SVComponentWithChildren &
	React.HTMLAttributes<HTMLElement>;

const Grid = forwardRef<React.HTMLAttributes<HTMLElement>, GridProps>(
	function Grid(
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
			classes: ['grid', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		const classesInner = getClasses({
			classes: ['grid-inner', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		// Build a style object from the cols prop
		function handleColsAndGap(
			obj: AvailableGridBreakpoints,
			gapParam: GapArrayOrNumber | undefined,
		): React.CSSProperties {
			const keys = Object.keys(obj) as Array<
				keyof AvailableGridBreakpoints
			>;
			const rtn: { [key: string]: number | string | undefined } =
				{};
			keys.forEach((key) => {
				rtn[`--${key}-cols`] = obj[key];
			});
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
	},
);

export default Grid;

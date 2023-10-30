import React, { forwardRef } from 'react';
import { getClasses } from '../../lib/componentLib';
import {
	SVComponent,
	SVComponentWithChildren,
} from '../../types/shared';
import styles from './Panel.module.css';
import ErrorBoundary from '../ErrorBoundary';

export type PanelColumnProps = {
	/**
	 * Sets the width of the panel column out of twelve columns
	 */
	size: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
} & SVComponentWithChildren &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * The PanelColumn component is used to fill the Panel component with columns of variable width
 */
export const PanelColumn = forwardRef<HTMLDivElement, PanelColumnProps>(
	function PanelColumn(
		{ size, children, className = '', style = {}, ...props },
		ref,
	) {
		const classes = getClasses({
			classes: ['panel-column', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		return (
			<ErrorBoundary name='Panel Column'>
				<div
					className={classes}
					ref={ref}
					style={
						{
							'--col-size': size,
							...style,
						} as React.CSSProperties
					}
					{...props}
				>
					{children}
				</div>
			</ErrorBoundary>
		);
	},
);

export type PanelProps = {
	/**
	 * Sets the child panel columns
	 */
	children:
		| React.ReactElement<PanelColumnProps>
		| React.ReactElement<PanelColumnProps>[];
	/**
	 * Sets the HTML tag for the panel. Default is `div`.
	 */
	as?: React.ElementType;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLElement>;

/**
 * The Panel component takes any number of PanelColumn components as children and arranges them in a row
 */
export const Panel = forwardRef<HTMLElement, PanelProps>(function Panel(
	{ children, as = 'div', className = '', ...props },
	ref,
) {
	const classes = getClasses({
		classes: ['panel', ...className.trim().split(' ')],
		cssModules: [styles],
	});
	const Tag = as as React.ElementType;

	return (
		<ErrorBoundary name='Panel'>
			<div className={styles['panel-container']}>
				<Tag
					ref={ref}
					className={classes}
					{...props}
				>
					{children}
				</Tag>
			</div>
		</ErrorBoundary>
	);
});

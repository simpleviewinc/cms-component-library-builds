import React from 'react';
import { getClasses } from '../../lib/componentLib';
import { SVComponentWithChildrenAndRef } from '../../types/shared';
import ErrorBoundary from '../ErrorBoundary';
import styles from './Panel.module.css';

export type PanelColumnProps = {
	/**
	 * Sets the width of the panel column out of twelve columns
	 */
	size: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
} & SVComponentWithChildrenAndRef;

/**
 * The PanelColumn component is used to fill the Panel component with columns of variable width
 */
export const PanelColumn = ({
	size,
	children,
	className = '',
	style = {},
	ref,
	...props
}: PanelColumnProps) => {
	const classes = getClasses({
		classes: ['panel-column', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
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
	);
};

export type PanelProps<C extends React.ElementType = 'div'> = {
	/**
	 * Sets the child panel columns
	 */
	children:
		| React.ReactElement<PanelColumnProps>
		| React.ReactElement<PanelColumnProps>[];
	/**
	 * Sets the HTML tag for the panel. Default is `div`.
	 */
	as?: C;
} & Omit<SVComponentWithChildrenAndRef<C>, 'as' | 'children'>;

/**
 * The Panel component takes any number of PanelColumn components as children and arranges them in a row
 */
export const Panel = <C extends React.ElementType = 'div'>({
	children,
	as,
	className = '',
	...props
}: PanelProps<C>) => {
	const classes = getClasses({
		classes: ['panel', ...className.trim().split(' ')],
		cssModules: [styles],
	});
	const Component = as || 'div';

	return (
		<ErrorBoundary name='Panel'>
			<div className={styles['panel-container']}>
				<Component
					className={classes}
					{...props}
				>
					{children}
				</Component>
			</div>
		</ErrorBoundary>
	);
};

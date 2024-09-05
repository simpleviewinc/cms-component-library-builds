import React, { forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponentWithChildren } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './ButtonGroup.module.css';

export type ButtonGroupProps = SVComponentWithChildren &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * The buttons can be grouped by wrapping them with the ButtonGroup component.
 * They need to be immediate children.
 */
const ButtonGroup = forwardRef<HTMLDivElement, ButtonGroupProps>(
	function ButtonGroup({ className = '', children, ...args }, ref) {
		const classes = getClasses({
			classes: ['button-group', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		return (
			<ErrorBoundary name='ButtonGroup'>
				<div
					ref={ref}
					className={classes}
					role='group'
					{...args}
				>
					{children}
				</div>
			</ErrorBoundary>
		);
	},
);

export default ButtonGroup;

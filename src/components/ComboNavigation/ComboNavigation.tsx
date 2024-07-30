import React, { forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './ComboNavigation.module.css';

export type ComboNavigationProps = SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * The Combo Navigation component provides a tree of navigation items for a desktop navigation. The tree can go up to 4 levels deep.
 */
const ComboNavigation = forwardRef<
	HTMLDivElement,
	ComboNavigationProps
>(function ComboNavigation({ className = '', ...otherProps }, ref) {
	const classes = getClasses({
		classes: ['combo-nav', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
		<ErrorBoundary name='ComboNavigation'>
			<div
				ref={ref}
				className={classes}
				{...otherProps}
			/>
		</ErrorBoundary>
	);
});

export default ComboNavigation;

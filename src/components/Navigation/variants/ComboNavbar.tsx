import React, { forwardRef } from 'react';
import ErrorBoundary from '../../ErrorBoundary';
import { SVComponent } from '../../../types/shared';
import { getClasses } from '../../../lib/componentLib';
import styles from './ComboNavbar.module.css';

// TODO: Delete `aria-label` and `sanitizedArgs` if not needed
// TODO: Swap `SVComponent` with `SVComponentWithChildren` if needed
// TODO: Delete all `TODO` comments in file.

export type ComboNavbarProps = {
	/**
	 * Aria label attribute for screen readers
	 */
	'aria-label'?: string;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

// TODO: Describe the component below. This description acts as Storybook documentation.
/**
 * The ComboNavbar component displays a header with combo navigation.
 */
const ComboNavbar = forwardRef<HTMLDivElement, ComboNavbarProps>(
	function ComboNavbar({ className = '', ...otherProps }, ref) {
		const classes = getClasses({
			classes: ['combo-navbar', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		const ariaLabel = otherProps?.['aria-label'];
		const sanitizedArgs = { ...otherProps };
		delete sanitizedArgs['aria-label'];

		return (
			<ErrorBoundary name='ComboNavbar'>
				<div
					ref={ref}
					className={classes}
					{...sanitizedArgs}
				/>
			</ErrorBoundary>
		);
	},
);

export default ComboNavbar;

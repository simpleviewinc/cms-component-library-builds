import React, { forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponentWithChildren } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './NavCallsToAction.module.css';

export type NavCallsToActionProps = SVComponentWithChildren &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * The Nav Calls to Action component accepts any children and maintains them in a vertically centered row.
 *
 * There are CSS variables that can be used to override the base styles:
 * - `--nav-cta-color-override`: overrides the text color
 * - `--nav-cta-background-override`: overrides the background color
 */
const NavCallsToAction = forwardRef<
	HTMLDivElement,
	NavCallsToActionProps
>(function NavCallsToAction(
	{ children, className = '', ...otherProps },
	ref,
) {
	const classes = getClasses({
		classes: [
			'nav-calls-to-action',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	return (
		<ErrorBoundary name='NavCallsToAction'>
			<div
				ref={ref}
				className={classes}
				{...otherProps}
			>
				{children}
			</div>
		</ErrorBoundary>
	);
});

export default NavCallsToAction;

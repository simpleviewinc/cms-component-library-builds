import React, { forwardRef } from 'react';

import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './Calendar.module.css';

/*
TODO:
	- Delete `aria-label` and `sanitizedArgs` if not needed
	- Swap `SVComponent` with `SVComponentWithChildren` if needed
*/

export type CalendarProps = {
	/**
	 * Aria label attribute for screen readers
	 */
	'aria-label'?: string;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * TODO: Describe the component here
 */
const Calendar = forwardRef<HTMLDivElement, CalendarProps>(
	function Calendar({ className = '', ...args }, ref) {
		const classes = getClasses({
			classes: ['calendar', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		const ariaLabel = args?.['aria-label'];
		const sanitizedArgs = { ...args };
		delete sanitizedArgs['aria-label'];

		return (
			<ErrorBoundary name='Calendar'>
				<div
					ref={ref}
					className={classes}
					{...sanitizedArgs}
				/>
			</ErrorBoundary>
		);
	},
);

export default Calendar;

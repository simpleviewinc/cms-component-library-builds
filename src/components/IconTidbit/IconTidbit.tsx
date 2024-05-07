import React, { forwardRef } from 'react';

import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './IconTidbit.module.css';

/*
TODO:
	- Delete `aria-label` and `sanitizedArgs` if not needed
	- Swap `SVComponent` with `SVComponentWithChildren` if needed
*/

export type IconTidbitProps = {
	/**
	 * Aria label attribute for screen readers
	 */
	'aria-label'?: string;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * TODO: Describe the component here
 */
const IconTidbit = forwardRef<HTMLDivElement, IconTidbitProps>(
	function IconTidbit({ className = '', ...args }, ref) {
		const classes = getClasses({
			classes: ['icon-tidbit', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		const ariaLabel = args?.['aria-label'];
		const sanitizedArgs = { ...args };
		delete sanitizedArgs['aria-label'];

		return (
			<ErrorBoundary name='IconTidbit'>
				<div
					ref={ref}
					className={classes}
					{...sanitizedArgs}
				/>
			</ErrorBoundary>
		);
	},
);

export default IconTidbit;

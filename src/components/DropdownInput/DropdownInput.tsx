import React, { forwardRef } from 'react';

import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './DropdownInput.module.css';

export type DropdownInputProps = {
	/**
	 * 
	 */
} & SVComponent & // or SVComponentWithChildren
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * The `DropdownInput` component allows users to select one option from a list.
 */
const DropdownInput = forwardRef<HTMLDivElement, DropdownInputProps>(
	function DropdownInput({ className = '', ...args }, ref) {
		const classes = getClasses({
			classes: ['dropdown-input', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		return (
			<ErrorBoundary name='DropdownInput'>
				<div
					ref={ref}
					className={classes}
					{...args}
				/>
			</ErrorBoundary>
		);
	},
);

export default DropdownInput;

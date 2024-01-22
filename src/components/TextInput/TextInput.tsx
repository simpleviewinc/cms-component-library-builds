import React, { forwardRef } from 'react';

import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './TextInput.module.css';

export type TextInputVariants = 'text' | 'textarea' | 'search';

export type TextInputProps = {
	/**
	 * Label for the input field
	 */
	label: string;
	/**
	 * The variant/type of the text input, defaults to `text`
	 */
	variant?: TextInputVariants;
	/**
	 * The hint text displayed below the input field
	 */
	hint?: string;
} & SVComponent & // or SVComponentWithChildren
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * the text input component is a component that allows the user to enter text
 */
const TextInput = forwardRef<HTMLDivElement, TextInputProps>(
	function TextInput({ className = '', ...args }, ref) {
		const classes = getClasses({
			classes: ['text-input', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		return (
			<ErrorBoundary name='TextInput'>
				<div
					ref={ref}
					className={classes}
					{...args}
				/>
			</ErrorBoundary>
		);
	},
);

export default TextInput;

import React, { forwardRef } from 'react';

import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './TextareaInput.module.css';

export type TextareaInputProps = {
	/**
	 * Label for the input field, **required**
	 */
	label: string;
	/**
	 * Programmatic name of the input field, **required**
	 */
	name: string;
	/**
	 * Placeholder text for the input field
	 */
	placeholder?: string;
	/**
	 * The hint text displayed below the input field
	 */
	hint?: string;
} & SVComponent &
	React.TextareaHTMLAttributes<HTMLTextAreaElement>;

/**
 * The Textarea input component is a component that allows the user to enter text
 *
 * The accessibility of this component depends on the use of
 * unique `name` props, and the use of a `label` prop. Using the same
 * `name` prop for multiple inputs will cause the labels and
 * hint text to be read incorrectly by screen readers
 *
 * All native `textarea` props passed in will be applied to the `textarea` element
 */
const TextareaInput = forwardRef<
	HTMLTextAreaElement,
	TextareaInputProps
>(function TextareaInput(
	{
		name = `input-${Math.random()}`,
		label = '',
		hint,
		placeholder,
		className = '',
		...args
	},
	ref,
) {
	const classes = getClasses({
		classes: ['textarea-input', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
		<ErrorBoundary name='TextareaInput'>
			<div className={classes}>
				<label htmlFor={`${name}-input`}>
					{label}
					<textarea
						ref={ref}
						aria-describedby={
							hint ? `${name}-hinttext` : undefined
						}
						placeholder={placeholder}
						id={`${name}-input`}
						name={name}
						rows={args.rows || 5}
						{...args}
					/>
				</label>
				{!!hint && (
					<span
						id={`${name}-hinttext`}
						className={styles.hint}
					>
						{hint}
					</span>
				)}
			</div>
		</ErrorBoundary>
	);
});

export default TextareaInput;

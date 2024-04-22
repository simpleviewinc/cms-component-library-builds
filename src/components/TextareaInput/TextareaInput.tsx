import React, { forwardRef } from 'react';

import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './TextareaInput.module.css';

export type TextareaInputProps = {
	/**
	 * Label for the input field
	 */
	label: string;
	/**
	 * Programmatic name of the input field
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
	/**
	 * The option to hide or display the label visually. The label content will still be present for screen readers while the label is hidden.
	 */
	labelHidden?: boolean;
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
		id,
		name,
		label,
		hint,
		placeholder,
		labelHidden = false,
		className = '',
		...args
	},
	ref,
) {
	const classes = getClasses({
		classes: ['textarea-input', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	if (process.env.NODE_ENV !== 'production') {
		if (!label) {
			// eslint-disable-next-line no-console
			console.error(
				'You must provide a `label` prop to the TextareaInput component.',
			);
		}
		if (!name) {
			// eslint-disable-next-line no-console
			console.error(
				'You must provide a `name` prop to the TextareaInput component.',
			);
		}
	}

	const NAME = name || `input-${Math.random()}`;
	const ID = id || NAME;

	return (
		<ErrorBoundary name='TextareaInput'>
			<div className={classes}>
				<label
					htmlFor={ID}
					className={labelHidden ? 'sr-only' : ''}
				>
					{label}
				</label>
				<textarea
					ref={ref}
					aria-describedby={
						hint ? `${ID}-hinttext` : undefined
					}
					placeholder={placeholder}
					id={ID}
					name={NAME}
					rows={args.rows || 5}
					{...args}
				/>
				{!!hint && (
					<span
						id={`${ID}-hinttext`}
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

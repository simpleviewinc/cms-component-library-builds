import React, { forwardRef } from 'react';

import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './TextInput.module.css';

export type TextInputSizes = 'sm' | 'md';

export type TextInputProps = {
	/**
	 * The size of the text input field (not the font size, just the input field itself), defaults to `sm`
	 */
	variant?: TextInputSizes;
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
	React.InputHTMLAttributes<HTMLInputElement>;

/**
 * the text input component is a component that allows the user to enter text
 *
 * The accessibility of this component depends on the use of
 * unique `name` props, and the use of a `label` prop. Using the same
 * `name` prop for multiple inputs will cause the labels and
 * hint text to be read incorrectly by screen readers
 *
 * All native `input` props passed in will be applied to the input element
 */
const TextInput = forwardRef<HTMLInputElement, TextInputProps>(
	function TextInput(
		{
			id,
			variant = 'sm',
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
			classes: [
				'text-input',
				variant,
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		if (process.env.NODE_ENV !== 'production') {
			if (!label) {
				// eslint-disable-next-line no-console
				console.error(
					'You must provide a `label` prop to the TextInput component.',
				);
			}
			if (!name) {
				// eslint-disable-next-line no-console
				console.error(
					'You must provide a `name` prop to the TextInput component.',
				);
			}
		}

		const NAME = name || `input-${Math.random()}`;
		const ID = id || NAME;

		return (
			<ErrorBoundary name='TextInput'>
				<div className={classes}>
					<label
						htmlFor={ID}
						className={labelHidden ? 'sr-only' : ''}
					>
						{label}
					</label>
					<input
						ref={ref}
						type='text'
						aria-describedby={
							hint ? `${ID}-hinttext` : undefined
						}
						placeholder={placeholder}
						id={ID}
						name={NAME}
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
	},
);

export default TextInput;
